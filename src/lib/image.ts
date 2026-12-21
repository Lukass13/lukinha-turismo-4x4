import { SITE } from '../config/site'
import { IMAGES, type ImageKey, type SiteImage } from '../data/images'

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

/** srcset de uma imagem: o definido na biblioteca (fotos locais) ou o gerado (Unsplash). */
export const srcSetOf = (img: SiteImage): string | undefined => img.srcSet ?? imageSrcSet(img.src)

/** URL absoluta 1200x630 para Open Graph / dados estruturados. */
export function ogImage(img: SiteImage): string {
  if (img.og) return `${SITE.url}${img.og}`
  if (isUnsplash(img.src)) return imageUrl(img.src, 1200, 630)
  return `${SITE.url}${img.src}`
}
