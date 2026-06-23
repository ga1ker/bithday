'use client'

import { useRef, useState } from 'react'
import { Play, Video } from 'lucide-react'
import { Reveal } from '@/components/reveal'

export function VideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [playing, setPlaying] = useState(false)

  // Replace this with the path/URL of your own video (e.g. /videos/fati.mp4)
  const videoSrc = '/StoryExport.mov'

  const handlePlay = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <section id="video" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 font-script text-3xl text-primary">
            <Video className="h-6 w-6" />
            Un video para ti
          </span>
        </Reveal>
        <Reveal delay={150}>
          <h2 className="font-heading mt-3 text-4xl font-bold text-balance text-foreground sm:text-5xl">
            Algunos momentos bonitos
          </h2>
        </Reveal>
      </div>

      <Reveal variant="scale" delay={250}>
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="relative md:aspect-video overflow-hidden rounded-3xl border border-border bg-secondary shadow-xl shadow-primary/10">
            {videoSrc ? (
              <>
                {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                <video
                  ref={videoRef}
                  src={videoSrc}
                  className="h-full w-full object-cover"
                  onClick={handlePlay}
                  onEnded={() => setPlaying(false)}
                  playsInline
                />
                {!playing && (
                  <button
                    onClick={handlePlay}
                    aria-label="Reproducir video"
                    className="absolute inset-0 flex items-center justify-center bg-foreground/20"
                  >
                    <span className="animate-pulse-soft flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                      <Play className="ml-1 h-9 w-9 fill-current" />
                    </span>
                  </button>
                )}
              </>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 text-center text-primary/80">
                <span className="animate-pulse-soft flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
                  <Play className="ml-1 h-9 w-9 fill-current" />
                </span>
                <p className="max-w-sm px-6 text-sm font-medium text-muted-foreground">
                  Espacio reservado para tu video especial. Añade el archivo en{' '}
                  <code className="rounded bg-secondary px-1 font-mono text-primary">
                    /public/videos
                  </code>{' '}
                  y enlázalo aquí.
                </p>
              </div>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
