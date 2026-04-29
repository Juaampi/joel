import { Expand } from 'lucide-react/dist/esm/lucide-react.js'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function GallerySection({ content }) {
  return (
    <section id="galeria" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          label={content.gallery.label}
          title={content.gallery.title}
          description={content.gallery.description}
        />

        <div className="grid auto-rows-[260px] gap-4 md:grid-cols-3">
          {content.gallery.items.map((image, index) => (
            <Reveal key={image.alt} delay={index * 0.04}>
              <figure
                className={`group surface-card relative h-full overflow-hidden rounded-[1.7rem] ${image.span ?? ''}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/18 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-5">
                  <div>
                    <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-brand-strong)]">
                      Imagen editable
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">{image.alt}</p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/14 bg-black/24 text-white">
                    <Expand className="h-4 w-4" />
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
