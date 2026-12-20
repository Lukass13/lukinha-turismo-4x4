import { IMAGES, type ImageKey } from '../data/images'

const WIDTHS = [480, 768, 1080, 1440, 1920]

const isUnsplash = (src: string) => src.startsWith('https://images.unsplash.com/')

export function imageUrl(src: string, width = 1200, height?: number): string {
  if (!isUnsplash(src)) return src
  const h = height ? `&h=${height}` : ''
  return `${src}?auto=format&fit=crop&w=${width}${h}&q=70`
}

export function imageSrcSet(src: string, maxWidth = 1920): string | undefined {
  if (!isUnsplash(src)) return undefined
  return WIDTHS.filter((w) => w <= maxWidth)
    .map((w) => `${imageUrl(src, w)} ${w}w`)
    .join(', ')
}

export const getImage = (key: ImageKey) => IMAGES[key]
