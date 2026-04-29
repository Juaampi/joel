import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function FireSolutionsSection({ content }) {
  return (
    <section id="antifuego" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          label={content.fireSolutions.label}
          title={content.fireSolutions.title}
          description={content.fireSolutions.description}
          align="left"
        />

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="rounded-[2rem] border border-[rgba(240,163,32,0.18)] bg-[linear-gradient(145deg,rgba(240,163,32,0.12),rgba(255,255,255,0.02))] p-7 sm:p-9">
              <div className="space-y-4">
                {content.fireSolutions.bullets.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/8 bg-black/24 px-5 py-4 text-sm leading-7 text-white/80"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5">
            {content.fireSolutions.cards.map((card, index) => {
              const Icon = card.icon

              return (
                <Reveal key={card.title} delay={index * 0.08} x={16} y={0}>
                  <article className="surface-card rounded-[1.7rem] p-6 sm:p-7">
                    <div className="flex items-start gap-4">
                      <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[rgba(240,163,32,0.12)] text-[var(--color-brand-strong)]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-white">{card.title}</h3>
                        <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">{card.text}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
