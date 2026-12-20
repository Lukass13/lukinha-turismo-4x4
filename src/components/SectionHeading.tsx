import type { ReactNode } from 'react'

type Props = {
  eyebrow: string
  title: ReactNode
  text?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
  as?: 'h1' | 'h2'
  id?: string
}

export function SectionHeading({ eyebrow, title, text, align = 'left', tone = 'dark', as = 'h2', id }: Props) {
  const H = as
  const center = align === 'center' ? 'mx-auto text-center items-center' : ''
  return (
    <div className={`reveal flex max-w-2xl flex-col ${center}`}>
      <span className={`eyebrow ${tone === 'light' ? 'text-sun-400' : ''}`}>
        <span className="h-px w-6 bg-current" aria-hidden="true" />
        {eyebrow}
      </span>
      <H
        id={id}
        className={`mt-4 text-[2.1rem] leading-[1.08] font-semibold sm:text-5xl ${
          tone === 'light' ? 'text-sand-50' : 'text-ink-900'
        }`}
      >
        {title}
      </H>
      {text && (
        <p className={`mt-5 text-lg leading-relaxed ${tone === 'light' ? 'text-sand-100/80' : 'text-ink-800/75'}`}>
          {text}
        </p>
      )}
    </div>
  )
}
