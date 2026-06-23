import Image from 'next/image'
import { Camera, Plus } from 'lucide-react'
import { Reveal } from '@/components/reveal'

// Replace `src` with your own photos (place them in /public/images).
// Slots with src = null show an empty "add photo" placeholder.
const photos: { src: string | null; caption: string; tall?: boolean }[] = [
  { src: '/images/photo-1.jpg', caption: 'Momentos dulces', tall: true },
  { src: '/images/photo-2.jpg', caption: '' },
  { src: '/images/photo-4.jpg', caption: 'Nosotros hace unos años', tall: true },
  { src: '/images/photo-3.jpg', caption: 'Una niña tierna' },
  { src: '/images/photo-5.jpg', caption: 'Mi favorita' },
  { src: '/images/photo-6.png', caption: 'T amooo' },
  { src: '/images/photo-7.png', caption: 'bbysita t amo' },
]

export function PhotoGallery() {
  return (
    <section id="galeria" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 font-script text-3xl text-primary">
            <Camera className="h-6 w-6" />
            Mis recuerdos contigo
          </span>
        </Reveal>
        <Reveal delay={150}>
          <h2 className="font-heading mt-3 text-4xl font-bold text-balance text-foreground sm:text-5xl">
            Una galería llena de ti
          </h2>
        </Reveal>
        <Reveal delay={250}>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
            Un rinconcito para guardar los momentos más bonitos.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-14 grid max-w-5xl auto-rows-[220px] grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
        {photos.map((photo, i) => (
          <Reveal
            key={i}
            variant="scale"
            delay={i * 90}
            className={photo.tall ? 'row-span-2' : ''}
          >
            <figure className="group relative h-full w-full overflow-hidden rounded-3xl border border-border bg-secondary shadow-sm">
              {photo.src ? (
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-primary/70">
                  <Plus className="h-8 w-8" />
                  <span className="px-4 text-center text-sm font-medium">
                    {photo.caption}
                  </span>
                </div>
              )}
              {photo.src && (
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-foreground/70 to-transparent p-4 text-left text-sm font-medium text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {photo.caption}
                </figcaption>
              )}
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
