'use client'

import { useCallback, useState } from 'react'
import { Cake, PartyPopper } from 'lucide-react'
import { Reveal } from '@/components/reveal'

type Confetti = {
  id: number
  left: number
  delay: number
  duration: number
  color: string
  size: number
}

const colors = [
  'oklch(0.64 0.18 350)',
  'oklch(0.75 0.13 350)',
  'oklch(0.85 0.09 75)',
  'oklch(0.7 0.1 20)',
  'oklch(0.9 0.06 350)',
]

export function CelebrationFinale() {
  const [confetti, setConfetti] = useState<Confetti[]>([])

  const celebrate = useCallback(() => {
    const batch: Confetti[] = Array.from({ length: 100 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      delay: Math.random() * 0.3,
      duration: 2.2 + Math.random() * 1.8,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 10 + Math.random() * 10,
    }))
    setConfetti(batch)
    window.setTimeout(() => setConfetti([]), 4500)
  }, [])

  return (
    <section
      id="celebrar"
      className="relative overflow-hidden px-6 py-28 text-center sm:py-36"
    >
      {/* confetti layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {confetti.map((c) => (
          <span
            key={c.id}
            className="absolute -top-6 rounded-sm"
            style={{
              left: `${c.left}%`,
              width: c.size,
              height: c.size * 1.6,
              backgroundColor: c.color,
              animation: `confetti-fall ${c.duration}s ${c.delay}s ease-in forwards`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes confetti-fall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
          100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
        }
      `}</style>

      <div className="relative mx-auto max-w-2xl">
        <Reveal variant="scale">
          <span className="mx-auto flex h-20 w-20 animate-gentle-float items-center justify-center rounded-full bg-secondary text-primary">
            <Cake className="h-10 w-10" />
          </span>
        </Reveal>
        <Reveal delay={150}>
          <h2 className="font-heading mt-6 text-4xl font-bold text-balance text-foreground sm:text-5xl">
            Espero q te haya gustado este pequeño detalle amor, quiero que sepas que estoy muy orgulloso de lo que eres
            y te amo y espero estar contigo muchos años más princesa.
          </h2>
        </Reveal>
        <Reveal delay={450}>
          <button
            onClick={celebrate}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-medium text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105 active:scale-95"
          >
            <PartyPopper className="h-6 w-6" />
            ¡Lanzar confeti!
          </button>
        </Reveal>
      </div>
    </section>
  )
}
