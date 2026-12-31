import React from 'react';

/**
 * Hidden SVG filter definitions for:
 * - Signature 1: 5 distinct rubber-stamp turbulence/displacement seeds (1–5)
 * - Signature 2: Rough hand-inked tab underline
 * - Subtle fixed fractal-noise grain overlay (~4% opacity)
 */
export function InkSvgDefs() {
  return (
    <>
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
      >
        <defs>
          {[1, 2, 3, 4, 5].map((seed) => (
            <filter
              key={seed}
              id={`ink-stamp-${seed}`}
              x="-8%"
              y="-14%"
              width="116%"
              height="128%"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.065 0.14"
                numOctaves="2"
                seed={seed * 17}
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale="2.6"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          ))}
          <filter id="ink-underline-rough" x="-4%" y="-40%" width="108%" height="180%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.09 0.45"
              numOctaves="2"
              seed="42"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <pattern
            id="ink-grain-pattern"
            width="180"
            height="180"
            patternUnits="userSpaceOnUse"
          >
            <filter id="ink-grain-filter">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.82"
                numOctaves="3"
                stitchTiles="stitch"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="180" height="180" filter="url(#ink-grain-filter)" />
          </pattern>
        </defs>
      </svg>
      <div className="ink-grain-overlay" aria-hidden="true">
        <svg width="100%" height="100%">
          <rect width="100%" height="100%" fill="url(#ink-grain-pattern)" />
        </svg>
      </div>
    </>
  );
}

/**
 * Crisp geometric parchment-ochre JS monogram mark
 */
export function JsMonogram({ size = 48 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="JS mark"
      className="shrink-0"
    >
      <rect x="3" y="3" width="58" height="58" stroke="#d1bc8c" strokeWidth="3.5" />
      <rect x="9" y="9" width="46" height="46" fill="#d1bc8c" />
      {/* Bold geometric J */}
      <path
        d="M27 20H32V39C32 43.2 29.4 45.5 25 45.5C22.2 45.5 20.1 44.5 18.8 42.8L22.3 39.2C23 40 23.8 40.5 24.8 40.5C26.3 40.5 27 39.6 27 38V20Z"
        fill="#0a0a0a"
      />
      {/* Bold geometric S */}
      <path
        d="M46.5 27.2C45.3 25.3 43.6 24.4 41.7 24.4C40 24.4 39 25.2 39 26.3C39 27.6 40.1 28.2 42.6 29.1C46.8 30.5 49 32.5 49 36.4C49 41.9 45.2 45.5 39.7 45.5C35.8 45.5 32.9 43.9 31.3 41.2L35 37.8C36.2 39.7 37.9 40.7 39.8 40.7C41.8 40.7 43.1 39.7 43.1 38.2C43.1 36.7 41.9 36 39 35C35.2 33.7 33.2 31.7 33.2 28.2C33.2 23.2 36.8 19.7 41.9 19.7C45.2 19.7 47.9 21 49.4 23.5L46.5 27.2Z"
        fill="#0a0a0a"
      />
    </svg>
  );
}

/**
 * Signature 1: Rubber-stamp highlight using rough SVG displacement
 */
export function Stamp({
  children,
  seed = 1,
  variant = 'accent',
  rotate,
  className = '',
}: {
  children: React.ReactNode;
  seed?: 1 | 2 | 3 | 4 | 5;
  variant?: 'accent' | 'error' | 'muted';
  rotate?: number;
  className?: string;
}) {
  const defaultRot = ((seed % 3) - 1) * 0.8;
  const style = {
    '--stamp-rot': `${rotate ?? defaultRot}deg`,
  } as React.CSSProperties;

  const variantClass =
    variant === 'error'
      ? 'ink-stamp-error'
      : variant === 'muted'
        ? 'ink-stamp-muted'
        : '';

  return (
    <span
      className={`ink-stamp ink-stamp-seed-${seed} ${variantClass} ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

/**
 * Flat InkTabs with thin #303030 baseline and animated rough #d1bc8c underline
 */
export interface InkTabItem<T extends string> {
  id: T;
  label: string;
  count?: string;
}

export function InkTabs<T extends string>({
  tabs,
  activeId,
  onChange,
  isFa,
  className = '',
}: {
  tabs: InkTabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  isFa: boolean;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={`flex items-center gap-1 sm:gap-5 border-b border-[#303030] overflow-x-auto no-scrollbar ${className}`}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            className={`relative inline-flex items-center gap-2 pb-3 pt-1 px-2 sm:px-0 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
              isFa ? 'text-[14px] font-medium' : 'text-[12px] tracking-[0.09em] uppercase font-medium'
            } ${active ? 'text-[#d1bc8c]' : 'text-[#8a8a8a] hover:text-white'}`}
          >
            <span>{tab.label}</span>
            {tab.count && (
              <bdi
                dir="ltr"
                className="text-[11px] font-[family-name:var(--font-mono)] text-[#686868] tabular-nums"
              >
                {tab.count}
              </bdi>
            )}
            {active && <span className="ink-tab-underline" aria-hidden="true" />}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Signature 2: Compact halftone dot-matrix SVG illustration
 * Finer white & grey dots on #0a0a0a with #d1bc8c focal points, crisp leader lines,
 * and small inline monospace labels dissolving cleanly into the background.
 */
export function HalftoneVisual({
  variant = 'event-loop',
  className = '',
}: {
  variant?: 'event-loop' | 'execution-flow' | 'dom-tree';
  className?: string;
}) {
  const cols = 48;
  const rows = 14;
  const step = 8.5;
  const width = cols * step;
  const height = rows * step + 34; // extra room for compact inline annotations
  const topPad = 14;

  const dots: Array<{ cx: number; cy: number; r: number; fill: string; opacity: number }> = [];

  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < cols; x += 1) {
      const nx = x / (cols - 1);
      const ny = y / (rows - 1);

      const dxEdge = Math.min(nx, 1 - nx) * 2.4;
      const dyEdge = Math.min(ny, 1 - ny) * 2.4;
      const vignette = Math.min(1, Math.min(dxEdge, dyEdge) ** 0.72);

      let radius = 0;
      let accent = false;

      if (variant === 'event-loop') {
        const cx = (nx - 0.62) * 2.35;
        const cy = (ny - 0.5) * 1.1;
        const dist = Math.sqrt(cx * cx + cy * cy);
        const ring = Math.exp(-Math.pow((dist - 0.42) * 7.5, 2));
        const inner = Math.exp(-Math.pow((dist - 0.16) * 9, 2));
        const stack = nx > 0.12 && nx < 0.27 && ny > 0.18 && ny < 0.84 ? 0.72 * Math.abs(Math.sin(ny * 22)) : 0;
        const queue = nx > 0.31 && nx < 0.44 && ny > 0.36 && ny < 0.64 ? 0.55 : 0;
        const intensity = Math.max(ring * 0.92, inner * 0.88, stack, queue);
        radius = intensity * 2.85 * vignette;
        accent = inner > 0.48 || (ring > 0.62 && ny < 0.38) || queue > 0.4;
      } else if (variant === 'execution-flow') {
        const wave = Math.sin(nx * Math.PI * 3.5) * 0.24 + 0.5;
        const band = Math.exp(-Math.pow((ny - wave) * 6.5, 2));
        const node =
          Math.exp(-Math.pow((nx - 0.2) * 9, 2) - Math.pow((ny - 0.65) * 6, 2)) +
          Math.exp(-Math.pow((nx - 0.5) * 9, 2) - Math.pow((ny - 0.3) * 6, 2)) +
          Math.exp(-Math.pow((nx - 0.8) * 9, 2) - Math.pow((ny - 0.6) * 6, 2));
        const intensity = Math.max(band * 0.68, Math.min(1, node));
        radius = intensity * 2.75 * vignette;
        accent = node > 0.4;
      } else {
        // DOM tree
        const root = Math.exp(-Math.pow((nx - 0.5) * 10, 2) - Math.pow((ny - 0.18) * 6, 2));
        const bL = Math.exp(-Math.pow((nx - 0.28) * 9, 2) - Math.pow((ny - 0.54) * 6, 2));
        const bR = Math.exp(-Math.pow((nx - 0.72) * 9, 2) - Math.pow((ny - 0.54) * 6, 2));
        const l1 = Math.exp(-Math.pow((nx - 0.16) * 11, 2) - Math.pow((ny - 0.84) * 6, 2));
        const l2 = Math.exp(-Math.pow((nx - 0.4) * 11, 2) - Math.pow((ny - 0.84) * 6, 2));
        const l3 = Math.exp(-Math.pow((nx - 0.6) * 11, 2) - Math.pow((ny - 0.84) * 6, 2));
        const l4 = Math.exp(-Math.pow((nx - 0.84) * 11, 2) - Math.pow((ny - 0.84) * 6, 2));
        const nodes = Math.max(root, bL, bR, l1, l2, l3, l4);
        const field = 0.15 * vignette;
        radius = Math.max(nodes * 2.9, field * 3.0) * vignette;
        accent = root > 0.45 || bL > 0.5 || bR > 0.5;
      }

      if (radius < 0.34) continue;
      const fill = accent ? '#d1bc8c' : radius > 1.75 ? '#e4e4e4' : '#737373';
      const opacity = Math.min(0.95, Math.max(0.18, radius / 2.65));

      dots.push({
        cx: x * step + step / 2,
        cy: topPad + y * step + step / 2,
        r: Math.min(3.1, radius),
        fill,
        opacity,
      });
    }
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`w-full h-auto max-h-[210px] block select-none ${className}`}
      role="img"
      aria-label="Halftone JavaScript execution diagram"
    >
      {dots.map((d, idx) => (
        <circle key={idx} cx={d.cx} cy={d.cy} r={d.r} fill={d.fill} opacity={d.opacity} />
      ))}

      {variant === 'event-loop' && (
        <g fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#8a8a8a">
          <line x1={82} y1={topPad + 98} x2={82} y2={height - 14} stroke="#444" strokeWidth="0.8" />
          <circle cx={82} cy={topPad + 98} r={2} fill="#d1bc8c" />
          <text x={82} y={height - 4} textAnchor="middle" fill="#a8a195">call stack</text>

          <line x1={154} y1={topPad + 72} x2={154} y2={height - 14} stroke="#444" strokeWidth="0.8" />
          <circle cx={154} cy={topPad + 72} r={2} fill="#d1bc8c" />
          <text x={154} y={height - 4} textAnchor="middle" fill="#d1bc8c">microtask</text>

          <line x1={254} y1={topPad + 96} x2={254} y2={height - 14} stroke="#444" strokeWidth="0.8" />
          <circle cx={254} cy={topPad + 96} r={2} fill="#d1bc8c" />
          <text x={254} y={height - 4} textAnchor="middle" fill="#a8a195">event loop</text>
        </g>
      )}

      {variant === 'dom-tree' && (
        <g fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#8a8a8a">
          <line x1={204} y1={topPad + 24} x2={204} y2={8} stroke="#444" strokeWidth="0.8" />
          <text x={204} y={6} textAnchor="middle" fill="#d1bc8c">document</text>

          <line x1={114} y1={topPad + 64} x2={114} y2={height - 14} stroke="#444" strokeWidth="0.8" />
          <text x={114} y={height - 4} textAnchor="middle" fill="#a8a195">element</text>

          <line x1={294} y1={topPad + 64} x2={294} y2={height - 14} stroke="#444" strokeWidth="0.8" />
          <text x={294} y={height - 4} textAnchor="middle" fill="#a8a195">listener</text>

          <line x1={204} y1={topPad + 100} x2={204} y2={height - 14} stroke="#444" strokeWidth="0.8" />
          <text x={204} y={height - 4} textAnchor="middle" fill="#d1bc8c">event</text>
        </g>
      )}
    </svg>
  );
}
