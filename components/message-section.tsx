import { Reveal } from '@/components/reveal'
import { CuteSticker, type StickerName } from '@/components/cute-sticker'

const highlights: { sticker: StickerName; title: string; text: string }[] = [
  {
    sticker: 'kitty',
    title: 'Tu corazón',
    text: 'Eres una niña muy linda y con muy bonitos sentimientos.',
  },
  {
    sticker: 'pig',
    title: 'Tu belleza 😍',
    text: 'Estás muuy guapa bby, siempre te digo q me encantas muchooo.',
  },
  {
    sticker: 'pony',
    title: 'Tu intelgencia',
    text: 'Siempre que me cuentas cosas de tu carrera me impresiono por todo lo que sabees (aunq algunas no lo valoren jiji).',
  },
  {
    sticker: 'boots',
    title: 'Tu forma de ser',
    text: 'Eres muy atenta, siempre me ayudas y es muy lindo eso, sabes que también puedes contar conmigo.',
  },
]

export function MessageSection() {
  return (
    <section id="mensaje" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="font-script text-3xl text-primary">
            Querida Fati
          </span>
        </Reveal>
        <Reveal delay={150}>
          <h2 className="font-heading mt-3 text-4xl font-bold text-balance text-foreground sm:text-5xl">
            Aunq no esté contigo, te mando un fuerte abrazo y un besito bby
          </h2>
        </Reveal>
        <Reveal delay={300}>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            21 años no es tanto como crees, pero es una nueva etapa y te deseo que esté llena de
            recuerdos bonitos, felicidad y mucha paz. Estoy muy orgulloso de todo lo que has logrado
            cada vez llegarán nuevos retos y estoy seguro que tienes fuerza para pasarlos todos,
            además de tu fuerza quiero destacar otras cosas de ti (no son todas, no acabaría)...
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((item, i) => (
          <Reveal key={item.title} variant="scale" delay={i * 120}>
            <div className="h-full rounded-3xl border border-border bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-lg hover:shadow-primary/10">
              <CuteSticker name={item.sticker} size={64} className="mx-auto" />
              <h3 className="font-heading mt-4 text-xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
