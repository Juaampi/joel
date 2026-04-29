import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function BenefitsSection({ content }) {
  return (
    <section className="border-y border-white/6 bg-black/20 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          label={content.benefits.label}
          title={content.benefits.title}
          description=""
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {content.benefits.items.map((benefit, index) => {
            const Icon = benefit.icon

            return (
              <Reveal key={benefit.title} delay={index * 0.05}>
                <article className="surface-card rounded-[1.6rem] p-6">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-[rgba(240,163,32,0.12)] text-[var(--color-brand-strong)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">{benefit.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">{benefit.text}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
