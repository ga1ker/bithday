import { Heart } from 'lucide-react'
import { FallingPetals } from '@/components/falling-petals'
import { Hero } from '@/components/hero'
import { MessageSection } from '@/components/message-section'
import { PhotoGallery } from '@/components/photo-gallery'
import { VideoSection } from '@/components/video-section'
import { WishesWall } from '@/components/wishes-wall'
import { CelebrationFinale } from '@/components/celebration-finale'

export default function Page() {
  return (
    <main className="relative">
      <FallingPetals />
      <div className="relative z-10">
        <Hero />
        <MessageSection />
        <PhotoGallery />
        <VideoSection />
        <CelebrationFinale />

        <footer className="border-t border-border px-6 py-12 text-center">
          <p className="font-script text-3xl text-primary">
            Feliz Cumpleaños, Bbysita
          </p>
        </footer>
      </div>
    </main>
  )
}
