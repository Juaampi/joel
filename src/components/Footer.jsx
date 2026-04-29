import {
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react/dist/esm/lucide-react.js'
import { Reveal } from './Reveal'

export function Footer({ content }) {
  return (
    <footer id="contacto" className="border-t border-white/6 bg-black/45">
      <div className="section-shell py-14 sm:py-16">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr_0.9fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src={content.brand.logo}
                  alt={`Logo ${content.brand.name}`}
                  className="h-14 w-14 rounded-2xl object-contain"
                />
                <div>
                  <p className="font-display text-base font-bold text-white">{content.brand.name}</p>
                  <p className="text-xs uppercase tracking-[0.25em] text-[var(--color-brand)]">
                    {content.brand.owner}
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--color-muted)]">
                Especialistas en construcción en seco, cielorrasos, paredes, aislaciones y
                terminaciones con atención directa por WhatsApp.
              </p>
            </div>

            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.22em] text-white">
                Navegación
              </p>
              <div className="mt-5 flex flex-col gap-3 text-sm text-white/78">
                {content.navigation.map((item) => (
                  <a key={item.href} href={item.href} className="transition hover:text-[var(--color-brand-strong)]">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.22em] text-white">
                Redes
              </p>
              <div className="mt-5 flex flex-col gap-3 text-sm text-white/78">
                <a href={content.social.instagram.href}>{content.social.instagram.label}</a>
                <a href={content.social.facebook.href}>{content.social.facebook.label}</a>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="mt-1 h-4 w-4 text-[var(--color-brand-strong)]" />
                <a href={content.contact.callLink} className="text-sm text-white/78">
                  {content.contact.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 text-[var(--color-brand-strong)]" />
                <p className="text-sm text-white/78">{content.contact.coverage}</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock3 className="mt-1 h-4 w-4 text-[var(--color-brand-strong)]" />
                <p className="text-sm text-white/78">{content.contact.schedule}</p>
              </div>
              <a
                className="primary-button mt-2 w-full"
                href={content.contact.whatsappLink}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Solicitar presupuesto
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 border-t border-white/6 pt-5 text-xs text-white/42">
          © {new Date().getFullYear()} {content.brand.name} - {content.brand.owner}
        </div>
      </div>
    </footer>
  )
}
