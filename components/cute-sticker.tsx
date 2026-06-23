import Image from 'next/image'

export const stickers = {
  kitty: '/images/sticker-kitty.png',
  pig: '/images/sticker-pig.png',
  pony: '/images/sticker-pony.png',
  boots: '/images/sticker-boots.png',
} as const

export type StickerName = keyof typeof stickers

/** A circular cute sticker badge that matches the pink theme. */
export function CuteSticker({
  name,
  size = 64,
  className = '',
  float = false,
}: {
  name: StickerName
  size?: number
  className?: string
  float?: boolean
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-card bg-secondary shadow-md ring-1 ring-primary/15 ${
        float ? 'animate-gentle-float' : ''
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src={stickers[name] || '/placeholder.svg'}
        alt=""
        width={size}
        height={size}
        className="h-full w-full object-cover"
      />
    </span>
  )
}
