const STAMP_SEEDS = [1, 2, 3, 4, 5] as const;

export function SvgFilters() {
  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed h-0 w-0 overflow-hidden"
        width="0"
        height="0"
      >
        <defs>
          {STAMP_SEEDS.map((seed) => (
            <filter
              key={seed}
              id={`ink-stamp-${seed}`}
              x="-12%"
              y="-22%"
              width="124%"
              height="144%"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.065 0.09"
                numOctaves="2"
                seed={seed * 13}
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

          <filter
            id="ink-underline"
            x="-6%"
            y="-60%"
            width="112%"
            height="220%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.045 0.14"
              numOctaves="2"
              seed="7"
              result="underlineNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="underlineNoise"
              scale="2.2"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Fixed subtle printed-paper grain overlay (~4% opacity) */}
      <svg
        aria-hidden="true"
        className="paper-grain"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="viewport-paper-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect
          width="100%"
          height="100%"
          filter="url(#viewport-paper-noise)"
        />
      </svg>
    </>
  );
}
