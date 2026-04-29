import { ArrowRight, MessageCircle } from 'lucide-react/dist/esm/lucide-react.js'
import { Reveal } from './Reveal'

export function CtaBanner({ content }) {
  return (
    <section className="pb-20">
      <div className="section-shell">
        <Reveal>
          <div className="rounded-[2.2rem] border border-[rgba(240,163,32,0.2)] bg-[linear-gradient(135deg,rgba(240,163,32,0.16),rgba(255,255,255,0.02))] p-8 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-2xl">
              <span className="section-label mb-5">Presupuesto rápido</span>
              <h2 className="font-display text-3xl font-black leading-tight text-white sm:text-4xl">
                {content.cta.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/78 sm:text-base">{content.cta.text}</p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0">
              <a
                className="primary-button"
                href={content.contact.whatsappLink}
                target="_blank"
                rel="noreferrer"
              >
                <ArrowRight className="h-4 w-4" />
                {content.cta.primaryLabel}
              </a>
              <a
                className="secondary-button"
                href={content.contact.whatsappLink}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                {content.cta.secondaryLabel}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
