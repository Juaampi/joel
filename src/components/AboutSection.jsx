import { CheckCircle2 } from 'lucide-react/dist/esm/lucide-react.js'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function AboutSection({ content }) {
  return (
    <section id="nosotros" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          label={content.about.label}
          title={content.about.title}
          description=""
          align="left"
        />

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="surface-card rounded-[2rem] p-7 sm:p-9">
              <div className="space-y-5 text-sm leading-8 text-[var(--color-copy)] sm:text-base">
                {content.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="rounded-[2rem] border border-[rgba(240,163,32,0.16)] bg-[linear-gradient(180deg,rgba(240,163,32,0.12),rgba(240,163,32,0.03))] p-7 sm:p-9">
              <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                Mejoramos spacing, lectura y jerarquía visual sin perder identidad.
              </p>
              <div className="mt-6 space-y-4">
                {content.about.checklist.map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-2xl bg-black/18 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-brand-strong)]" />
                    <p className="text-sm leading-7 text-white/80">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
