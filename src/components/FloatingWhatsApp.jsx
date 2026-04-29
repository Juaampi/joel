import { MessageCircle } from 'lucide-react/dist/esm/lucide-react.js'

export function FloatingWhatsApp({ content }) {
  return (
    <a
      href={content.contact.whatsappLink}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3"
    >
      <span className="hidden rounded-full border border-white/10 bg-black/80 px-3 py-2 text-xs font-semibold text-white shadow-lg md:block">
        WhatsApp
      </span>
      <span className="relative flex h-15 w-15 items-center justify-center rounded-full bg-[var(--color-whatsapp)] text-white shadow-[0_18px_35px_rgba(37,211,102,0.38)] transition duration-300 hover:scale-105">
        <span className="absolute inset-0 animate-ping rounded-full bg-[var(--color-whatsapp)] opacity-25" />
        <MessageCircle className="relative z-10 h-7 w-7" />
      </span>
    </a>
  )
}
