'use client'

import { useEffect, useState } from 'react'
import { Heart } from 'lucide-react'

type Petal = {
  left: number
  size: number
  duration: number
  delay: number
  drift: number
  opacity: number
}

export function FallingPetals({ count = 18 }: { count?: number }) {
  // Generate petals only on the client to avoid SSR/CSR hydration mismatch
  // caused by Math.random() producing different values on each render.
  const [petals, setPetals] = useState<Petal[]>([])

  useEffect(() => {
    setPetals(
      Array.from({ length: count }).map((_, i) => ({
        left: (i / count) * 100 + Math.random() * 6,
        size: 12 + Math.random() * 22,
        duration: 9 + Math.random() * 10,
        delay: Math.random() * 12,
        drift: (Math.random() - 0) * 160,
        opacity: 0.35 + Math.random() * 0.45,
      })),
    )
  }, [count])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {petals.map((p, i) => (
        <span
          key={i}
          className="animate-float-up absolute bottom-0 text-primary/70"
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
            // @ts-expect-error custom property
            '--drift': `${p.drift}px`,
          }}
        >
          <Heart
            style={{ width: p.size, height: p.size }}
            className="fill-current"
          />
        </span>
      ))}
    </div>
  )
}
