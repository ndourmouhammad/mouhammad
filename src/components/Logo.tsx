interface LogoProps {
  className?: string;
}

export function Logo({ className = "h-9 w-9" }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="30"
        fill="#481922"
        className="stroke-transparent dark:stroke-[#e3a7b2]/40"
        strokeWidth="2"
      />
      <path
        d="M17 45V19h6.2l8.8 14.3L40.8 19H47v26h-6V29.3l-8.1 12.6h-1.8L23 29.3V45h-6Z"
        fill="#ffffff"
      />
    </svg>
  );
}
