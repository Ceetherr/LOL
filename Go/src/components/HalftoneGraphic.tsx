import { useMemo } from 'react';
import type { Lang } from '../types';

interface HalftoneGraphicProps {
  lang: Lang;
}

export function HalftoneGraphic({ lang }: HalftoneGraphicProps) {
  const dots = useMemo(() => {
    const items: { cx: number; cy: number; r: number; op: number; accent: boolean }[] = [];
    const cols = 42;
    const rows = 14;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col * 13 + 12;
        const y = row * 12 + 12;
        // Dissolve at edges into #0a0a0a + denser along the goroutine pipeline bands
        const nx = (col - cols / 2) / (cols / 2);
        const ny = (row - rows / 2) / (rows / 2);
        const edgeFade = Math.max(0, 1 - (nx * nx * 0.85 + ny * ny * 0.95));
        const wave = Math.sin(col * 0.35 + row * 0.45) * 0.5 + 0.5;
        const band =
          row === 4 || row === 7 || row === 10
            ? 0.9
            : col >= 13 && col <= 27 && row >= 3 && row <= 11
              ? 0.72
              : 0.4;
        const density = edgeFade * wave * band;
        if (density < 0.14) continue;
        const r = Math.min(3.3, 0.75 + density * 2.4);
        const accent = (col >= 15 && col <= 25 && (row === 4 || row === 7 || row === 10)) ||
          (col === 8 && row === 7) ||
          (col === 33 && row === 7);
        items.push({
          cx: x,
          cy: y,
          r,
          op: Number((0.18 + density * 0.68).toFixed(2)),
          accent,
        });
      }
    }
    return items;
  }, []);

  return (
    <figure className="my-2 w-full max-w-[560px] select-none overflow-hidden" dir="ltr">
      <svg
        viewBox="0 0 564 196"
        className="w-full h-auto block"
        role="img"
        aria-label={
          lang === 'fa'
            ? 'نمودار نقطه‌ای خط لوله هم‌زمانی گوروتین و کانال در Go'
            : 'Halftone diagram of Go goroutines communicating over typed channels'
        }
      >
        {dots.map((d, i) => (
          <circle
            key={i}
            cx={d.cx}
            cy={d.cy}
            r={d.r}
            fill={d.accent ? '#5ea4b8' : '#8a8a8a'}
            fillOpacity={d.op}
          />
        ))}

        {/* Clean leader lines & technical monospace callouts */}
        <line x1="116" y1="96" x2="196" y2="60" stroke="#5ea4b8" strokeWidth="1" strokeDasharray="2 3" />
        <line x1="116" y1="96" x2="196" y2="96" stroke="#5ea4b8" strokeWidth="1" />
        <line x1="116" y1="96" x2="196" y2="132" stroke="#5ea4b8" strokeWidth="1" strokeDasharray="2 3" />

        <line x1="338" y1="60" x2="430" y2="96" stroke="#76bdd1" strokeWidth="1" strokeDasharray="2 3" />
        <line x1="338" y1="96" x2="430" y2="96" stroke="#76bdd1" strokeWidth="1" />
        <line x1="338" y1="132" x2="430" y2="96" stroke="#76bdd1" strokeWidth="1" strokeDasharray="2 3" />

        <rect x="24" y="82" width="90" height="28" rx="2" fill="#0a0a0a" stroke="#262626" />
        <text x="69" y="100" textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono, monospace">
          main()
        </text>

        <rect x="198" y="46" width="138" height="24" rx="2" fill="#0a0a0a" stroke="#262626" />
        <text x="267" y="62" textAnchor="middle" fill="#5ea4b8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          go worker(1)
        </text>

        <rect x="198" y="84" width="138" height="24" rx="2" fill="#0a0a0a" stroke="#262626" />
        <text x="267" y="100" textAnchor="middle" fill="#5ea4b8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          go worker(2)
        </text>

        <rect x="198" y="122" width="138" height="24" rx="2" fill="#0a0a0a" stroke="#262626" />
        <text x="267" y="138" textAnchor="middle" fill="#5ea4b8" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          go worker(3)
        </text>

        <rect x="432" y="82" width="108" height="28" rx="2" fill="#0a0a0a" stroke="#5ea4b8" strokeOpacity="0.55" />
        <text x="486" y="100" textAnchor="middle" fill="#d1bc8c" fontSize="11" fontFamily="JetBrains Mono, monospace">
          {'chan <- v'}
        </text>
      </svg>
    </figure>
  );
}
