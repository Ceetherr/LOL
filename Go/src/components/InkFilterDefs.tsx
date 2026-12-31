export function InkFilterDefs() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden', pointerEvents: 'none' }}
    >
      <defs>
        <filter id="stamp-1" x="-5%" y="-12%" width="110%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.065" numOctaves="2" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="stamp-2" x="-5%" y="-12%" width="110%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.075" numOctaves="2" seed="23" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="stamp-3" x="-5%" y="-12%" width="110%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.058" numOctaves="2" seed="37" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="stamp-4" x="-5%" y="-12%" width="110%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="2" seed="53" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.1" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="stamp-5" x="-5%" y="-12%" width="110%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.068" numOctaves="2" seed="71" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="ink-stroke" x="-4%" y="-40%" width="108%" height="180%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}
