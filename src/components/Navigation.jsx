import { Menu, MessageCircle, X } from 'lucide-react/dist/esm/lucide-react.js'
import { useState } from 'react'

export function Navigation({ content }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-black/72 backdrop-blur-xl">
      <div className="section-shell">
        <div className="flex min-h-18 items-center justify-between gap-4 py-3">
          <a href="#inicio" className="flex items-center gap-3">
            <img
              src={content.brand.logo}
              alt={`Logo ${content.brand.name}`}
              className="h-12 w-12 rounded-xl object-contain"
            />
            <div>
              <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
                {content.brand.name}
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-brand)]">
                {content.brand.owner}
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 lg:flex">
            {content.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/80 transition hover:text-[var(--color-brand-strong)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a className="primary-button" href={content.contact.whatsappLink} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              Solicitar presupuesto
            </a>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-white lg:hidden"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open ? (
          <div className="flex flex-col gap-4 border-t border-white/8 py-4 lg:hidden">
            {content.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-white/84"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              className="primary-button w-full"
              href={content.contact.whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              Solicitar presupuesto
            </a>
          </div>
        ) : null}
      </div>
    </header>
  )
}
