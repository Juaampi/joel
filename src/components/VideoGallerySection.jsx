import { PlayCircle } from 'lucide-react/dist/esm/lucide-react.js'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function VideoGallerySection({ content, mode = 'full' }) {
  const [featuredVideo, ...videoItems] = content.videoGallery.items
  const showFeatured = mode === 'full' || mode === 'featured'
  const showGallery = (mode === 'full' || mode === 'gallery') && videoItems.length > 0

  return (
    <section id="videos" className="border-y border-white/6 bg-black/20 py-20 sm:py-24">
      <div className="section-shell">
        {showFeatured ? (
          <>
            <SectionHeading
              label={content.videoGallery.label}
              title={content.videoGallery.title}
              description={content.videoGallery.description}
            />

            <Reveal>
              <article className="surface-card overflow-hidden rounded-[2.25rem] p-5 sm:p-7 lg:p-8">
                <div className="mb-6 flex flex-col gap-4 text-center">
                  <span className="section-label mx-auto">Trabajo real en obra</span>
                  <h3 className="font-display text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
                    {featuredVideo.title}
                  </h3>
                  <p className="mx-auto max-w-3xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
                    {featuredVideo.description}
                  </p>
                </div>

                <div className="rounded-[2rem] border border-white/8 bg-[linear-gradient(180deg,#101010,#050505)] p-4 sm:p-6">
                  <div className="mx-auto w-full max-w-[390px] rounded-[2.5rem] border border-white/10 bg-[#0b0b0b] p-3 shadow-[0_25px_60px_rgba(0,0,0,0.45)]">
                    <div className="relative overflow-hidden rounded-[2rem] border border-white/8 bg-black">
                      <div className="pointer-events-none absolute left-1/2 top-3 z-20 h-6 w-28 -translate-x-1/2 rounded-full bg-black/88 ring-1 ring-white/6" />
                      <video
                        className="aspect-[9/16] w-full bg-black object-cover"
                        controls
                        preload="metadata"
                        poster={featuredVideo.poster}
                      >
                        <source src={featuredVideo.src} type="video/mp4" />
                      </video>
                      <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full bg-black/58 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                        <PlayCircle className="h-3.5 w-3.5 text-[var(--color-brand-strong)]" />
                        Video real
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </>
        ) : null}

        {showGallery ? (
          <div className="mt-14">
            <Reveal>
              <div className="mb-8 text-center">
                <span className="section-label">Galería de videos</span>
                <h3 className="mt-5 font-display text-2xl font-black text-white sm:text-3xl">
                  Más trabajos en video
                </h3>
              </div>
            </Reveal>

            <div className="grid gap-6 md:grid-cols-2">
              {videoItems.map((item, index) => (
                <Reveal key={item.title} delay={index * 0.06 + 0.08}>
                  <article className="surface-card overflow-hidden rounded-[1.8rem]">
                    <div className="relative">
                      <video
                        className="aspect-video w-full bg-black object-contain"
                        controls
                        preload="metadata"
                        poster={item.poster}
                      >
                        <source src={item.src} type="video/mp4" />
                      </video>
                      <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 rounded-full bg-black/52 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                        <PlayCircle className="h-4 w-4 text-[var(--color-brand-strong)]" />
                        Video editable
                      </div>
                    </div>
                    <div className="space-y-3 p-6">
                      <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                      <p className="text-sm leading-7 text-[var(--color-muted)]">{item.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  )
}
