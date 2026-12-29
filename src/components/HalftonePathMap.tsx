import {useMemo} from 'react';
import type {PathGoalId} from '../data/languages';

interface HalftoneNode {
  id: string;
  x: number;
  y: number;
  r: number;
  paths: PathGoalId[];
}

const NODES: HalftoneNode[] = [
  {id: 'zero', x: 76, y: 158, r: 5.5, paths: ['from-zero', 'apps-scripts', 'websites', 'systems-safety', 'data-sql']},
  {id: 'html', x: 168, y: 74, r: 4.8, paths: ['websites', 'from-zero']},
  {id: 'js', x: 288, y: 92, r: 5.2, paths: ['websites']},
  {id: 'py', x: 178, y: 176, r: 5.4, paths: ['apps-scripts', 'from-zero', 'data-sql']},
  {id: 'sql', x: 292, y: 204, r: 4.8, paths: ['websites', 'apps-scripts', 'data-sql']},
  {id: 'go', x: 382, y: 148, r: 4.6, paths: ['apps-scripts']},
  {id: 'blood', x: 196, y: 274, r: 6.2, paths: ['systems-safety', 'from-zero']},
  {id: 'rust', x: 312, y: 290, r: 4.6, paths: ['systems-safety']},
  {id: 'cpp', x: 406, y: 256, r: 4.4, paths: ['systems-safety']},
];

const EDGES: Array<{from: string; to: string; paths: PathGoalId[]}> = [
  {from: 'zero', to: 'html', paths: ['websites', 'from-zero']},
  {from: 'html', to: 'js', paths: ['websites']},
  {from: 'js', to: 'sql', paths: ['websites']},
  {from: 'zero', to: 'py', paths: ['apps-scripts', 'from-zero']},
  {from: 'py', to: 'sql', paths: ['apps-scripts', 'data-sql']},
  {from: 'sql', to: 'go', paths: ['apps-scripts']},
  {from: 'py', to: 'html', paths: ['from-zero']},
  {from: 'zero', to: 'blood', paths: ['systems-safety']},
  {from: 'py', to: 'blood', paths: ['from-zero']},
  {from: 'blood', to: 'rust', paths: ['systems-safety']},
  {from: 'rust', to: 'cpp', paths: ['systems-safety']},
];

const NODE_MAP = Object.fromEntries(NODES.map((n) => [n.id, n]));

function distToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - ax, py - ay);
  let t = ((px - ax) * dx + (py - ay) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
}

interface HalftonePathMapProps {
  activePath: PathGoalId;
}

/**
 * Minimal halftone dot-matrix illustration representing connected learning paths.
 * Dissolves seamlessly into the #0a0a0a canvas with zero frame or border.
 */
export function HalftonePathMap({activePath}: HalftonePathMapProps) {
  const dots = useMemo(() => {
    const width = 460;
    const height = 350;
    const step = 14;
    const cx = width * 0.52;
    const cy = height * 0.5;
    const list: Array<{
      x: number;
      y: number;
      r: number;
      opacity: number;
      tone: string;
    }> = [];

    for (let y = 10; y < height - 6; y += step) {
      const rowOffset = Math.floor(y / step) % 2 === 0 ? 0 : step * 0.5;
      for (let x = 10 + rowOffset; x < width - 6; x += step) {
        // Radial vignette so dots dissolve softly into #0a0a0a
        const normX = (x - cx) / (width * 0.49);
        const normY = (y - cy) / (height * 0.49);
        const radial = Math.hypot(normX, normY);
        if (radial >= 1) continue;

        const edgeFade = Math.pow(Math.max(0, 1 - radial), 1.35);

        let nearestNode = 999;
        let nearActiveNode = 999;
        for (const node of NODES) {
          const d = Math.hypot(x - node.x, y - node.y);
          if (d < nearestNode) nearestNode = d;
          if (node.paths.includes(activePath) && d < nearActiveNode) {
            nearActiveNode = d;
          }
        }

        let nearestActiveEdge = 999;
        let nearestAnyEdge = 999;
        for (const edge of EDGES) {
          const a = NODE_MAP[edge.from];
          const b = NODE_MAP[edge.to];
          const d = distToSegment(x, y, a.x, a.y, b.x, b.y);
          if (d < nearestAnyEdge) nearestAnyEdge = d;
          if (edge.paths.includes(activePath) && d < nearestActiveEdge) {
            nearestActiveEdge = d;
          }
        }

        const nodeBoost = Math.max(0, 1 - nearestNode / 58);
        const activeBoost = Math.max(0, 1 - nearActiveNode / 44);
        const edgeBoost = Math.max(0, 1 - nearestAnyEdge / 26);
        const activeEdgeBoost = Math.max(0, 1 - nearestActiveEdge / 20);

        const baseRadius = 0.7 + edgeFade * 0.9;
        const radius =
          baseRadius + nodeBoost * 2.1 + edgeBoost * 0.8 + activeEdgeBoost * 0.65;

        const opacity = Math.min(
          0.95,
          edgeFade * (0.16 + nodeBoost * 0.44 + activeBoost * 0.28 + activeEdgeBoost * 0.26 + edgeBoost * 0.14),
        );

        if (opacity < 0.05) continue;

        const tone =
          activeBoost > 0.35 || activeEdgeBoost > 0.45
            ? '#eae6df'
            : nodeBoost > 0.42
              ? '#c9c4bc'
              : '#686868';

        list.push({
          x,
          y,
          r: Number(Math.min(radius, 3.6).toFixed(2)),
          opacity: Number(opacity.toFixed(2)),
          tone,
        });
      }
    }

    return list;
  }, [activePath]);

  return (
    <div className="pointer-events-none select-none w-full max-w-[460px]">
      <svg
        viewBox="0 0 460 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        aria-hidden="true"
      >
        {/* Subtle halftone matrix */}
        <g>
          {dots.map((dot, idx) => (
            <circle
              key={idx}
              cx={dot.x}
              cy={dot.y}
              r={dot.r}
              fill={dot.tone}
              opacity={dot.opacity}
            />
          ))}
        </g>

        {/* Quiet connecting path hairlines */}
        <g>
          {EDGES.map((edge) => {
            const a = NODE_MAP[edge.from];
            const b = NODE_MAP[edge.to];
            const active = edge.paths.includes(activePath);
            return (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={active ? '#eae6df' : '#686868'}
                strokeOpacity={active ? 0.52 : 0.18}
                strokeWidth={active ? 1.1 : 0.75}
                strokeDasharray={active ? undefined : '2 5'}
              />
            );
          })}
        </g>

        {/* Focal path nodes in bone white #eae6df */}
        <g>
          {NODES.map((node) => {
            const active = node.paths.includes(activePath);
            return (
              <g key={node.id}>
                {active && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.r + 6}
                    stroke="#eae6df"
                    strokeOpacity="0.28"
                    strokeWidth="0.9"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={active ? node.r : node.r * 0.65}
                  fill={active ? '#eae6df' : '#8a8a8a'}
                  opacity={active ? 0.96 : 0.42}
                />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
