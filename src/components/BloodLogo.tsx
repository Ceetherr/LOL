interface BloodLogoProps {
  size?: number;
  className?: string;
}

/**
 * Crisp geometric Blood droplet mark matching the LOL / TypeScript header style.
 */
export function BloodLogo({ size = 18, className }: BloodLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.25C12 2.25 4.5 10.6 4.5 15.4C4.5 19.54 7.86 22.5 12 22.5C16.14 22.5 19.5 19.54 19.5 15.4C19.5 10.6 12 2.25 12 2.25Z"
        fill="#dc1f3a"
      />
      <path
        d="M9.4 16.2C9.4 17.65 10.55 18.85 12 18.85"
        stroke="#0a0a0a"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.38"
      />
    </svg>
  );
}
