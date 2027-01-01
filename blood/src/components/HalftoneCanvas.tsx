import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../lib/i18n';

/**
 * Bayer 4x4 ordered dithering matrix (normalized 0..1)
 * Used to produce authentic screen-printed halftone dot-matrix visuals
 * that dissolve cleanly into the #0a0a0a background.
 */
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

interface GraphNode {
  id: string;
  x: number; // normalized 0..1
  y: number; // normalized 0..1
  label: string;
  sub: string;
  kind: 'entry' | 'fn' | 'cap' | 'mock';
  radius: number;
}

interface GraphEdge {
  from: string;
  to: string;
  mode: 'all' | 'live' | 'test';
}

const NODES: GraphNode[] = [
  { id: 'main', x: 0.14, y: 0.50, label: 'fn main()', sub: 'needs Stdio · fails IoError', kind: 'entry', radius: 0.095 },
  { id: 'cfg', x: 0.44, y: 0.28, label: 'read_cfg()', sub: 'needs std.sys.Fs', kind: 'fn', radius: 0.088 },
  { id: 'usr', x: 0.44, y: 0.72, label: 'fetch_user()', sub: 'needs pkg/http', kind: 'fn', radius: 0.088 },
  { id: 'fs', x: 0.78, y: 0.22, label: 'std.sys.Fs', sub: 'disk / MemFs', kind: 'cap', radius: 0.086 },
  { id: 'http', x: 0.78, y: 0.54, label: 'pkg/http', sub: 'live / TestServer', kind: 'cap', radius: 0.086 },
  { id: 'clock', x: 0.78, y: 0.82, label: 'std.sys.Clock', sub: 'sys / SimClock', kind: 'mock', radius: 0.072 },
];

const EDGES: GraphEdge[] = [
  { from: 'main', to: 'cfg', mode: 'all' },
  { from: 'main', to: 'usr', mode: 'all' },
  { from: 'cfg', to: 'fs', mode: 'live' },
  { from: 'cfg', to: 'clock', mode: 'test' },
  { from: 'usr', to: 'http', mode: 'live' },
  { from: 'usr', to: 'clock', mode: 'all' },
];

interface HalftoneGraphProps {
  mode: 'live' | 'test';
  onModeChange?: (mode: 'live' | 'test') => void;
  className?: string;
}

/**
 * Signature 2: Interactive halftone illustration of Blood's capability dependency graph.
 * White and grey dots dissolve into #0a0a0a with crimson focal target marks, paths, and particles.
 * Hover or click any node to trace its exact static capability edges.
 */
export function HalftoneGraph({ mode, className = '' }: HalftoneGraphProps) {
  const { lang } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>('cfg');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [size, setSize] = useState({ w: 720, h: 360 });

  const focusId = hoveredId ?? selectedId;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      const w = Math.max(300, Math.round(rect.width));
      const h = Math.max(260, Math.min(390, Math.round(w * 0.5)));
      setSize({ w, h });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size.w * dpr;
    canvas.height = size.h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    const start = performance.now();

    const activeEdges = new Set<string>();
    const activeNodes = new Set<string>([focusId]);
    for (const e of EDGES) {
      if (e.from === focusId || e.to === focusId) {
        activeEdges.add(`${e.from}->${e.to}`);
        activeNodes.add(e.from);
        activeNodes.add(e.to);
      }
    }

    const draw = (now: number) => {
      const t = reducedMotion ? 0.35 : (now - start) / 1000;
      const { w, h } = size;

      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, w, h);

      // 1. Ordered-dithered halftone dot matrix field dissolving into black
      const step = w < 460 ? 7 : 6;
      const cols = Math.ceil(w / step);
      const rows = Math.ceil(h / step);

      for (let r = 0; r < rows; r++) {
        const py = r * step + step * 0.5;
        const ny = py / h;
        // Soft vertical edge fade so art dissolves into #0a0a0a with zero frame
        const fadeY = Math.sin(Math.PI * ny);
        for (let c = 0; c < cols; c++) {
          const px = c * step + step * 0.5;
          const nx = px / w;
          const fadeX = Math.sin(Math.PI * nx);
          const edgeMask = Math.pow(Math.max(0, fadeX * fadeY), 0.55);
          if (edgeMask < 0.08) continue;

          // Subtle ambient density wave + strong node mass wells
          let intensity = 0.14 * edgeMask;
          let crimsonWeight = 0;

          for (const node of NODES) {
            const dx = (px - node.x * w) / (Math.min(w, h) * node.radius * 2.1);
            const dy = (py - node.y * h) / (Math.min(w, h) * node.radius * 2.1);
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 1.25) {
              const falloff = Math.pow(Math.max(0, 1 - dist / 1.25), 1.45);
              const isFocus = node.id === focusId;
              const isLit = activeNodes.has(node.id);
              // Concentric halftone ring modulation inside nodes
              const ring = 0.72 + 0.28 * Math.cos(dist * 10 - (isFocus ? t * 2.4 : 0));
              intensity = Math.max(intensity, falloff * ring * (isFocus ? 0.96 : isLit ? 0.74 : 0.44));
              if (isFocus) {
                crimsonWeight = Math.max(crimsonWeight, falloff * 0.92);
              } else if (isLit && node.kind === 'cap' && mode === 'live') {
                crimsonWeight = Math.max(crimsonWeight, falloff * 0.45);
              } else if (isLit && node.kind === 'mock' && mode === 'test') {
                crimsonWeight = Math.max(crimsonWeight, falloff * 0.55);
              }
            }
          }

          // Dither density boost along connecting paths
          for (const e of EDGES) {
            const a = NODES.find((n) => n.id === e.from)!;
            const b = NODES.find((n) => n.id === e.to)!;
            const ax = a.x * w;
            const ay = a.y * h;
            const bx = b.x * w;
            const by = b.y * h;
            const vx = bx - ax;
            const vy = by - ay;
            const len2 = vx * vx + vy * vy || 1;
            const proj = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / len2));
            const lx = ax + proj * vx;
            const ly = ay + proj * vy;
            const dLine = Math.hypot(px - lx, py - ly);
            const isActiveEdge = activeEdges.has(`${e.from}->${e.to}`);
            if (dLine < (isActiveEdge ? 14 : 9)) {
              const lineFall = Math.pow(1 - dLine / (isActiveEdge ? 14 : 9), 1.8);
              intensity = Math.max(intensity, lineFall * (isActiveEdge ? 0.65 : 0.25));
              if (isActiveEdge) crimsonWeight = Math.max(crimsonWeight, lineFall * 0.78);
            }
          }

          const bayer = BAYER_4X4[r % 4][c % 4];
          if (intensity <= bayer * 0.85) continue;

          const dotR = Math.min(step * 0.44, 0.75 + intensity * (step * 0.34));
          if (crimsonWeight > 0.32) {
            ctx.fillStyle = `rgba(220, 31, 58, ${Math.min(1, 0.52 + crimsonWeight * 0.48)})`;
          } else if (intensity > 0.58) {
            ctx.fillStyle = `rgba(255, 255, 255, ${0.42 + intensity * 0.5})`;
          } else {
            const g = Math.round(92 + intensity * 120);
            ctx.fillStyle = `rgba(${g}, ${g}, ${g}, ${0.28 + intensity * 0.42})`;
          }

          ctx.beginPath();
          ctx.arc(px, py, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 2. Fine architectural leader lines & crimson particles along active edges
      for (const e of EDGES) {
        const a = NODES.find((n) => n.id === e.from)!;
        const b = NODES.find((n) => n.id === e.to)!;
        const isActiveEdge = activeEdges.has(`${e.from}->${e.to}`);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(a.x * w, a.y * h);
        ctx.lineTo(b.x * w, b.y * h);
        if (isActiveEdge) {
          ctx.strokeStyle = 'rgba(220, 31, 58, 0.85)';
          ctx.lineWidth = 1.25;
        } else {
          ctx.strokeStyle = 'rgba(138, 138, 138, 0.25)';
          ctx.lineWidth = 0.75;
          ctx.setLineDash([2, 4]);
        }
        ctx.stroke();
        ctx.restore();

        if (isActiveEdge && !reducedMotion) {
          for (let p = 0; p < 2; p++) {
            const u = (t * 0.42 + p * 0.5) % 1;
            const x = a.x * w + (b.x * w - a.x * w) * u;
            const y = a.y * h + (b.y * h - a.y * h) * u;
            ctx.fillStyle = '#dc1f3a';
            ctx.beginPath();
            ctx.arc(x, y, 2.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(x, y, 1.1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 3. Target reticles (no outer boxes/frames)
      for (const node of NODES) {
        const nx = node.x * w;
        const ny = node.y * h;
        const isFocus = node.id === focusId;
        const isLit = activeNodes.has(node.id);
        const arm = isFocus ? 9 : 6;

        ctx.strokeStyle = isFocus ? '#dc1f3a' : isLit ? '#ffffff' : '#686868';
        ctx.lineWidth = isFocus ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(nx - arm, ny);
        ctx.lineTo(nx + arm, ny);
        ctx.moveTo(nx, ny - arm);
        ctx.lineTo(nx, ny + arm);
        ctx.stroke();

        ctx.fillStyle = isFocus ? '#dc1f3a' : '#0a0a0a';
        ctx.beginPath();
        ctx.arc(nx, ny, isFocus ? 3.5 : 2.5, 0, Math.PI * 2);
        ctx.fill();
        if (!isFocus) {
          ctx.strokeStyle = isLit ? '#ffffff' : '#8a8a8a';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [size, focusId, mode]);

  const handlePointerPick = (clientX: number, clientY: number, isClick: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;

    let closest: GraphNode | null = null;
    let bestDist = 56;
    for (const n of NODES) {
      const d = Math.hypot(px - n.x * size.w, py - n.y * size.h);
      if (d < bestDist) {
        bestDist = d;
        closest = n;
      }
    }
    if (isClick && closest) {
      setSelectedId(closest.id);
    } else {
      setHoveredId(closest ? closest.id : null);
    }
  };

  const focusedNode = NODES.find((n) => n.id === focusId) || NODES[0];

  return (
    <div ref={containerRef} className={`w-full select-none ${className}`}>
      <div className="relative w-full" style={{ height: size.h }}>
        <canvas
          ref={canvasRef}
          onMouseMove={(e) => handlePointerPick(e.clientX, e.clientY, false)}
          onMouseLeave={() => setHoveredId(null)}
          onClick={(e) => handlePointerPick(e.clientX, e.clientY, true)}
          aria-label="Interactive halftone capability dependency graph"
          className="block w-full h-full cursor-crosshair"
        />

        {/* Thin leader-line text labels anchored directly on the canvas space */}
        {NODES.map((node) => {
          const isFocus = node.id === focusId;
          const isRight = node.x > 0.6;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
              dir="ltr"
              className="absolute -translate-y-1/2 text-left cursor-pointer group focus:outline-none"
              style={{
                left: `${node.x * 100}%`,
                top: `${node.y * 100}%`,
                transform: isRight
                  ? 'translate(-100%, -135%)'
                  : 'translate(14px, -118%)',
              }}
            >
              <span
                className={`block font-mono text-[11px] leading-tight whitespace-nowrap transition-colors ${
                  isFocus ? 'text-[#dc1f3a] font-semibold' : 'text-[#ffffff]/90 group-hover:text-white'
                }`}
              >
                {node.label}
              </span>
              <span className="hidden sm:block font-mono text-[10px] leading-tight text-[#8a8a8a] whitespace-nowrap">
                {node.id === 'fs' && mode === 'test'
                  ? 'provide MemFs'
                  : node.id === 'http' && mode === 'test'
                    ? 'provide Loopback'
                    : node.id === 'clock' && mode === 'test'
                      ? 'provide FakeClock'
                      : node.sub}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tiny inline readout under dissolving halftone */}
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#8a8a8a]">
        <p dir="ltr" className="font-mono">
          <span className="text-[#dc1f3a]">▸</span>{' '}
          <span className="text-[#ffffff]">{focusedNode.label}</span>
          {' — '}
          <span>
            {mode === 'test'
              ? lang === 'fa'
                ? 'isolated via provide { MemFs, Loopback, FakeClock }'
                : 'isolated via provide { MemFs, Loopback, FakeClock }'
              : lang === 'fa'
                ? 'verified statically before llvm emit'
                : 'verified statically before LLVM emit'}
          </span>
        </p>
        <span className="font-mono text-[11px] text-[#686868]">
          {mode === 'test' ? 'mode: test' : 'mode: live'}
        </span>
      </div>
    </div>
  );
}

interface GateItem {
  id: 'fn' | 'needs' | 'match' | 'provide';
  num: string;
  label: string;
  short: string;
}

const GATES: GateItem[] = [
  { id: 'fn', num: '01', label: 'let / fn', short: 'typed shape' },
  { id: 'needs', num: '02', label: 'needs { }', short: 'explicit i/o' },
  { id: 'match', num: '03', label: '?? / match', short: 'safety rails' },
  { id: 'provide', num: '04', label: 'provide', short: 'mock-free test' },
];

interface HalftoneCompilerGatesProps {
  activeGate: 'fn' | 'needs' | 'match' | 'provide';
  onSelectGate: (gate: 'fn' | 'needs' | 'match' | 'provide') => void;
}

/**
 * Interactive halftone diagram showing a call passing through Blood's 4 compiler gates.
 * Dissolves cleanly into #0a0a0a with zero frame or border.
 */
export function HalftoneCompilerGates({ activeGate, onSelectGate }: HalftoneCompilerGatesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 680, h: 170 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (!rect) return;
      setSize({
        w: Math.max(280, Math.round(rect.width)),
        h: rect.width < 480 ? 138 : 164,
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size.w * dpr;
    canvas.height = size.h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const activeIdx = Math.max(0, GATES.findIndex((g) => g.id === activeGate));
    const { w, h } = size;
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, w, h);

    const step = 5;
    const cols = Math.ceil(w / step);
    const rows = Math.ceil(h / step);
    const gateXs = GATES.map((_, i) => w * (0.14 + i * 0.24));
    const centerY = h * 0.52;

    for (let r = 0; r < rows; r++) {
      const py = r * step + step * 0.5;
      const ny = py / h;
      const fadeY = Math.sin(Math.PI * ny);
      for (let c = 0; c < cols; c++) {
        const px = c * step + step * 0.5;
        const nx = px / w;
        const fadeX = Math.sin(Math.PI * nx);
        const mask = Math.pow(Math.max(0, fadeX * fadeY), 0.45);
        if (mask < 0.08) continue;

        let intensity = 0.08 * mask;
        let crimson = 0;

        // Horizontal beam passing through gates
        const distBeam = Math.abs(py - centerY);
        if (distBeam < 12) {
          const b = Math.pow(1 - distBeam / 12, 1.6);
          intensity = Math.max(intensity, b * (px <= gateXs[activeIdx] ? 0.65 : 0.22));
          if (px <= gateXs[activeIdx] + 8) {
            crimson = Math.max(crimson, b * 0.72);
          }
        }

        // Gate halftone pillars
        gateXs.forEach((gx, idx) => {
          const dx = Math.abs(px - gx);
          const dy = Math.abs(py - centerY);
          if (dx < 26 && dy < h * 0.42) {
            const pFall = Math.pow(1 - dx / 26, 1.4) * Math.pow(1 - dy / (h * 0.42), 0.9);
            const isActive = idx === activeIdx;
            const isPassed = idx < activeIdx;
            intensity = Math.max(intensity, pFall * (isActive ? 0.95 : isPassed ? 0.58 : 0.34));
            if (isActive) crimson = Math.max(crimson, pFall * 0.95);
          }
        });

        const bayer = BAYER_4X4[r % 4][c % 4];
        if (intensity <= bayer * 0.82) continue;

        const rad = Math.min(step * 0.42, 0.7 + intensity * 1.65);
        if (crimson > 0.35) {
          ctx.fillStyle = `rgba(220, 31, 58, ${0.5 + crimson * 0.5})`;
        } else if (intensity > 0.5) {
          ctx.fillStyle = `rgba(255, 255, 255, ${0.42 + intensity * 0.5})`;
        } else {
          ctx.fillStyle = `rgba(116, 116, 116, ${0.32 + intensity * 0.4})`;
        }

        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Crisp horizontal spine line
    ctx.strokeStyle = 'rgba(138, 138, 138, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w * 0.04, centerY);
    ctx.lineTo(w * 0.96, centerY);
    ctx.stroke();

    ctx.strokeStyle = '#dc1f3a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.04, centerY);
    ctx.lineTo(gateXs[activeIdx], centerY);
    ctx.stroke();

    // Gate dots
    gateXs.forEach((gx, idx) => {
      const isActive = idx === activeIdx;
      const isPassed = idx < activeIdx;
      ctx.beginPath();
      ctx.arc(gx, centerY, isActive ? 5 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? '#dc1f3a' : isPassed ? '#ffffff' : '#0a0a0a';
      ctx.fill();
      if (!isActive) {
        ctx.strokeStyle = isPassed ? '#ffffff' : '#686868';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });
  }, [size, activeGate]);

  return (
    <div ref={containerRef} className="w-full select-none">
      <div className="relative w-full" style={{ height: size.h }}>
        <canvas
          ref={canvasRef}
          aria-label="Halftone compiler safety gates"
          className="block w-full h-full"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-1 grid grid-cols-4 px-[2%]" dir="ltr">
          {GATES.map((g) => {
            const active = g.id === activeGate;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onSelectGate(g.id)}
                className="pointer-events-auto text-center cursor-pointer group focus:outline-none"
              >
                <span
                  className={`block font-mono text-[11px] leading-tight transition-colors ${
                    active ? 'text-[#dc1f3a] font-semibold' : 'text-[#8a8a8a] group-hover:text-white'
                  }`}
                >
                  {g.num} {g.label}
                </span>
                <span className="hidden sm:block font-mono text-[10px] text-[#686868] leading-tight">
                  {g.short}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
