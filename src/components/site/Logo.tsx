export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`relative inline-flex items-center ${className}`}>
      <svg aria-hidden viewBox="0 0 60 40" className="absolute -left-2 top-1/2 h-[1.6em] w-[2.2em] -translate-y-1/2">
        <path
          d="M6 28c6-16 26-24 40-14 7 5 3 15-9 15-14 0-20-9-13-15"
          fill="none"
          stroke="var(--ember)"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
      <span className="relative font-script text-cream">Arsific</span>
    </span>
  );
}
