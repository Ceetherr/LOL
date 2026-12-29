interface BrandMarkProps {
  className?: string;
}

/**
 * Clean geometric bone-white mark representing an open index plate and sound bar.
 * Pure flat geometry — no shadows, no gradients, no glow.
 */
export function BrandMark({className = 'h-12 w-12'}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="6" width="8" height="36" fill="#eae6df" />
      <rect x="12" y="34" width="12" height="8" fill="#eae6df" />
      <circle cx="31" cy="18" r="10" stroke="#eae6df" strokeWidth="6" />
      <rect x="38" y="34" width="6" height="8" fill="#eae6df" />
    </svg>
  );
}
