import { Reveal } from './Reveal'

export function SectionHeading({ label, title, description, align = 'center' }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center'
  const hasSplitTitle = typeof title === 'object' && title !== null

  return (
    <Reveal className={`mx-auto mb-12 flex max-w-3xl flex-col gap-4 ${alignment}`}>
      <span className="section-label">{label}</span>
      <h2 className="font-display text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
        {hasSplitTitle ? (
          <>
            {title.main}{' '}
            <span className="text-[var(--color-brand-strong)]">{title.accent}</span>
          </>
        ) : (
          title
        )}
      </h2>
      {description ? (
        <p className="text-sm leading-7 text-[var(--color-muted)] sm:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
