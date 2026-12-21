import { IMAGES, type ImageKey, type SiteImage } from '../data/images'
import { imageUrl, srcSetOf } from '../lib/image'

type Props = {
  image: ImageKey
  className?: string
  sizes?: string
  priority?: boolean
  width?: number
  height?: number
  /** Para imagens decorativas (alt vazio). */
  decorative?: boolean
}

export function Photo({
  image,
  className = '',
  sizes = '(min-width: 1024px) 33vw, 100vw',
  priority = false,
  width = 1200,
  height = 800,
  decorative = false,
}: Props) {
  const img: SiteImage = IMAGES[image]
  return (
    <img
      src={imageUrl(img.src, 1080)}
      srcSet={srcSetOf(img)}
      sizes={sizes}
      alt={decorative ? '' : img.alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      style={img.position ? { objectPosition: img.position } : undefined}
      className={`object-cover ${className}`}
    />
  )
}
