import { IMAGES, type ImageKey } from '../data/images'
import { imageSrcSet, imageUrl } from '../lib/image'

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
  const img = IMAGES[image]
  return (
    <img
      src={imageUrl(img.src, 1080)}
      srcSet={imageSrcSet(img.src)}
      sizes={sizes}
      alt={decorative ? '' : img.alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      className={`object-cover ${className}`}
    />
  )
}
