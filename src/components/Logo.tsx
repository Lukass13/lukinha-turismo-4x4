type Props = { className?: string; tone?: 'light' | 'dark' }

/** Marca original: sol sobre a duna + trilha de pneu, com o nome em serifada. */
export function Logo({ className = '', tone = 'light' }: Props) {
  const text = tone === 'light' ? 'text-sand-50' : 'text-ink-900'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-hidden="true">
        <rect width="48" height="48" rx="14" fill="#17a497" />
        <circle cx="31" cy="18" r="7" fill="#f5c060" />
        <path d="M0 34c8-9 17-12 26-9s15 3 22-2v25H0z" fill="#f5eee1" />
        <path d="M0 40c9-6 18-8 27-5s14 2 21-1v14H0z" fill="#dccaa6" />
        <path
          d="M8 44c6-4 12-6 18-5"
          stroke="#0b2a2c"
          strokeWidth="1.6"
          strokeDasharray="2.2 2.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <span className={`flex flex-col leading-none ${text}`}>
        <span className="font-display text-[1.35rem] font-semibold tracking-tight">Lukinha</span>
        <span className="mt-1 text-[0.62rem] font-bold tracking-[0.28em] opacity-80">TURISMO 4X4</span>
      </span>
    </span>
  )
}
