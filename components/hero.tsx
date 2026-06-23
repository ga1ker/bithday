'use client'

import Image from 'next/image'
import { ChevronDown, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { CuteSticker } from '@/components/cute-sticker'
import { useRef } from 'react'

export function Hero() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const iniciarAudio = async () => {
    try {
      if (!audioRef.current) return;

      await audioRef.current.play();
    } catch (e) {
      console.error(e);
    }
  };


  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      <audio ref={audioRef} src="/paraiso.mp3" loop />
      {/* decorative floating flowers image */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/hero-flowers.png"
          alt=""
          fill
          priority
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      </div>

      {/* cute floating stickers */}
      <div className="pointer-events-none absolute inset-0 -z-0 hidden sm:block">
        <CuteSticker
          name="kitty"
          size={84}
          float
          className="absolute top-[18%] left-[12%]"
        />
        <CuteSticker
          name="pony"
          size={76}
          float
          className="absolute top-[24%] right-[14%]"
        />
        <CuteSticker
          name="pig"
          size={68}
          float
          className="absolute bottom-[20%] left-[18%]"
        />
        <CuteSticker
          name="boots"
          size={72}
          float
          className="absolute right-[16%] bottom-[22%]"
        />
      </div>

      <Reveal delay={100}>
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/70 px-5 py-2 text-sm font-medium tracking-widest text-primary uppercase backdrop-blur">
          <Sparkles className="h-4 w-4" />
          Hoy es el cumple de mi persona favorita
        </p>
      </Reveal>

      <Reveal delay={250}>
        <p className="font-script text-3xl text-secondary-foreground sm:text-4xl">
          Feliz Cumpleaños
        </p>
      </Reveal>

      <Reveal variant="scale" delay={350}>
        <h1 className="text-shimmer font-heading my-2 text-7xl leading-none font-bold tracking-tight sm:text-8xl md:text-9xl">
          Fati
        </h1>
      </Reveal>

      <Reveal delay={500}>
        <div className="mt-4 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-primary/40" />
          <span className="animate-gentle-float font-heading text-5xl font-semibold text-primary sm:text-6xl">
            21 años
          </span>
          <span className="h-px w-12 bg-primary/40" />
        </div>
      </Reveal>

      <Reveal delay={650}>
        <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Ya 21 añitos bby, esto es un nuevo paso en tu vida, gracias por darme
          la oportunidad de estar contigo en este punto de tu vida tan importante para ti y para mi
        </p>
      </Reveal>

      <Reveal delay={800}>
        <a
          href="#mensaje"
          onClick={iniciarAudio}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 font-medium text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105"
        >
          Iniciar recorrido
        </a>
      </Reveal>

      <a
        href="#mensaje"
        aria-label="Desplázate hacia abajo"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-primary"
      >
        <ChevronDown className="h-8 w-8 animate-bounce" />
      </a>
    </section>
  )
}
