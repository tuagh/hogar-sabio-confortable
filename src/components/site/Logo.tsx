export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path d="M14 31 32 16l18 15v17a2 2 0 0 1-2 2H16a2 2 0 0 1-2-2z" fill="none" className="stroke-primary-foreground" strokeWidth="4" strokeLinejoin="round" />
      <path d="M32 46c-6-3-8-8-5-14 5 0 9 2 10 6 1 3-1 6-5 8z" className="fill-secondary" />
    </svg>
  );
}
