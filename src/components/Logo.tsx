interface LogoProps {
  className?: string;
}

export function Logo({ className = 'h-8 w-8' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <polygon
        points="20,2 35.5,11 35.5,29 20,38 4.5,29 4.5,11"
        fill="#0d141e"
        stroke="#38bdf8"
        strokeWidth="1.75"
      />
      <polygon
        points="20,6.5 31.5,13.2 31.5,26.8 20,33.5 8.5,26.8 8.5,13.2"
        stroke="#38bdf8"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      <circle cx="20" cy="20" r="6.8" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="8 3" />
      <circle cx="20" cy="20" r="2.6" fill="#38bdf8" />
      <line x1="20" y1="2" x2="20" y2="9" stroke="#38bdf8" strokeWidth="1.2" />
      <line x1="20" y1="31" x2="20" y2="38" stroke="#38bdf8" strokeWidth="1.2" />
    </svg>
  );
}
