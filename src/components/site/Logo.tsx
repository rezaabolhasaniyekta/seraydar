export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" className="fill-primary" />
      <path d="M18 48V24l14-9 14 9v24h-9V36H27v12z" className="fill-primary-foreground" />
      <circle cx="32" cy="27" r="3.5" className="fill-brand" />
    </svg>
  );
}
