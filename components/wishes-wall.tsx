import { Quote } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { CuteSticker, type StickerName } from '@/components/cute-sticker'

// Notas personales, todas de mí para Fati. Edita los textos a tu gusto.
const notes: { sticker: StickerName; tag: string; text: string }[] = [
  {
    sticker: 'kitty',
    tag: 'Lo que admiro de ti',
    text: 'Me encanta tu forma de ver la vida, tu dulzura y lo fácil que es ser feliz a tu lado. Eres mi lugar favorito.',
  },
  {
    sticker: 'pony',
    tag: 'Nuestras aventuras',
    text: 'Contigo hasta lo más simple se vuelve una aventura. Gracias por cada risa, cada viaje y cada plan loco juntos.',
  },
  {
    sticker: 'pig',
    tag: 'Lo que te deseo',
    text: 'Que este año te traiga todo lo que sueñas. Yo voy a estar aquí, apoyándote y celebrándote en cada paso.',
  },
  {
    sticker: 'boots',
    tag: 'Mi promesa',
    text: 'Prometo seguir haciéndote reír, cuidarte y recordarte lo increíble que eres, hoy que cumples 21 y siempre.',
  },
]

export function WishesWall() {
  return (
    <section id="mensajes" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="font-script text-3xl text-primary">
            De mí para ti
          </span>
        </Reveal>
        <Reveal delay={150}>
          <h2 className="font-heading mt-3 text-4xl font-bold text-balance text-foreground sm:text-5xl">
            Cositas que quiero decirte
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
        {notes.map((note, i) => (
          <Reveal key={note.tag} delay={(i % 2) * 150}>
            <figure className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-sm transition-transform hover:-translate-y-1">
              <div className="flex items-center gap-3">
                <CuteSticker name={note.sticker} size={56} />
                <figcaption className="font-script text-2xl text-primary">
                  {note.tag}
                </figcaption>
              </div>
              <Quote className="mt-4 h-7 w-7 text-primary/30" />
              <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-pretty text-foreground">
                {note.text}
              </blockquote>
            </figure>
          </Reveal>
        ))}
      </div>

      <Reveal delay={200}>
        <p className="mx-auto mt-12 max-w-2xl text-center font-script text-3xl text-primary sm:text-4xl">
          Con todo mi amor, para la cumpleañera más linda.
        </p>
      </Reveal>
    </section>
  )
}
