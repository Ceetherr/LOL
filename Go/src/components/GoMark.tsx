interface GoMarkProps {
  size?: number;
  className?: string;
}

export function GoMark({ size = 44, className = '' }: GoMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
    >
      <path
        d="M15 11 H31 C37.627 11 42 15.8 42 24 C42 32.2 37.627 37 31 37 H11 L16.5 27.5 H29.5 C31.8 27.5 33 26.2 33 24 C33 21.8 31.8 20.5 29.5 20.5 H12.5 L15 11 Z"
        fill="#5ea4b8"
      />
      <polygon points="6,15 12.5,15 11.4,19.5 5,19.5" fill="#5ea4b8" />
      <polygon points="4,22.5 11,22.5 9.9,27 3,27" fill="#5ea4b8" />
    </svg>
  );
}
