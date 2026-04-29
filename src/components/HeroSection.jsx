import {
  ArrowRight,
  BadgeCheck,
  MessageCircle,
  PlayCircle,
} from 'lucide-react/dist/esm/lucide-react.js'
import { Reveal } from './Reveal'

export function HeroSection({ content }) {
  const { hero } = content
  const PrimaryIcon = hero.primaryCta.icon

  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={hero.poster}
          alt=""
          className="h-full w-full object-cover"
          style={{ objectPosition: hero.posterPosition ?? 'center center' }}
        />
        <div className="absolute inset-0 bg-black/62 md:bg-black/56" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/44 to-black/26" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/36 via-transparent to-[var(--color-bg)]" />
      </div>

      <div className="section-shell relative py-18 sm:py-24 lg:py-32">
        <div className="grid items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="max-w-3xl">
            <span className="section-label mb-6">
              <BadgeCheck className="h-3.5 w-3.5" />
              {hero.eyebrow}
            </span>
            <h1 className="font-display text-4xl font-black leading-[0.95] tracking-tight text-white sm:text-5xl lg:text-7xl">
              {hero.titleTop}{' '}
              <span className="text-[var(--color-brand-strong)]">{hero.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
              {hero.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="primary-button" href={hero.primaryCta.href} target="_blank" rel="noreferrer">
                <PrimaryIcon className="h-4 w-4" />
                {hero.primaryCta.label}
              </a>
              <a className="secondary-button" href={hero.secondaryCta.href}>
                <PlayCircle className="h-4 w-4" />
                {hero.secondaryCta.label}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="surface-card gold-glow rounded-[2rem] p-6 sm:p-8">
              <div className="flex items-center gap-3 border-b border-white/8 pb-5">
                <img
                  src={content.brand.logo}
                  alt={`Logo ${content.brand.name}`}
                  className="h-14 w-14 rounded-2xl object-contain"
                />
                <div>
                  <p className="font-display text-lg font-bold text-white">{content.brand.name}</p>
                  <p className="text-sm uppercase tracking-[0.25em] text-[var(--color-brand)]">
                    {content.brand.owner}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 py-6 sm:grid-cols-3">
                {hero.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-5 text-center"
                  >
                    <p className="font-display text-3xl font-black text-white">{stat.value}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/52">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-[1.6rem] border border-[rgba(240,163,32,0.18)] bg-[rgba(240,163,32,0.08)] p-5">
                <p className="text-sm leading-7 text-white/78">{hero.trustText}</p>
                <a
                  href={content.contact.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-strong)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Hablar por WhatsApp
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
