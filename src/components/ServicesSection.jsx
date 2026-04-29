import { ArrowRight } from 'lucide-react/dist/esm/lucide-react.js'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function ServicesSection({ content }) {
  return (
    <section id="servicios" className="border-y border-white/6 bg-black/22 py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          label={content.services.label}
          title={content.services.title}
          description={content.services.description}
        />

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {content.services.items.map((service, index) => {
            const Icon = service.icon

            return (
              <Reveal key={service.title} delay={index * 0.05}>
                <article className="surface-card group overflow-hidden rounded-[1.7rem] transition duration-300 hover:-translate-y-1">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                    <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(240,163,32,0.18)] text-[var(--color-brand-strong)] backdrop-blur">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="space-y-4 p-6">
                    <h3 className="font-display text-xl font-bold text-white">{service.title}</h3>
                    <p className="text-sm leading-7 text-[var(--color-muted)]">{service.description}</p>
                    <a
                      href={content.contact.whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-strong)]"
                    >
                      Solicitar presupuesto
                      <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
