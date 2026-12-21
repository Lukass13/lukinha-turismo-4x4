/**
 * ============================================================
 *  BIBLIOTECA DE IMAGENS — troque aqui pelas fotos reais da empresa.
 * ============================================================
 *  Como substituir:
 *   1. Coloque a foto em /public/images/ (ex.: /public/images/hilux-dunas.jpg)
 *      — de preferência .webp ou .jpg com ~1600px de largura.
 *   2. Troque o `src` correspondente por '/images/hilux-dunas.jpg'.
 *   3. Ajuste o `alt` (descrição da foto, importante para SEO e acessibilidade).
 *
 *  As fotos atuais são do Unsplash (licença livre para uso comercial) e
 *  servem como provisórias até a chegada das fotografias da empresa.
 *  Imagens do Unsplash recebem tamanhos responsivos automaticamente.
 */

export type SiteImage = {
  src: string
  alt: string
  /** srcset para fotos locais (ex.: '/images/foto-640.webp 640w, ...'). */
  srcSet?: string
  /** Versão 1200x630 para compartilhamento (Open Graph). */
  og?: string
  /** Enquadramento (CSS object-position), ex.: 'center 70%'. */
  position?: string
}

const u = (id: string) => `https://images.unsplash.com/photo-${id}`

export const IMAGES = {
  hero: {
    src: '/images/hero-sw4-1500.webp',
    srcSet: '/images/hero-sw4-640.webp 640w, /images/hero-sw4-960.webp 960w, /images/hero-sw4-1500.webp 1500w',
    og: '/images/hero-sw4-og.jpg',
    position: 'center 62%',
    alt: 'Toyota SW4 branca em trilha de areia entre a vegetação, com dunas ao fundo, no litoral do Ceará',
  },
  sunsetJeri: {
    src: u('1550574364-d19c7a455f91'),
    alt: 'Pôr do sol refletido na praia de Jericoacoara na maré baixa',
  },
  vilaJeri: {
    src: u('1639489358300-f8297bf9537a'),
    alt: 'Rua de areia da Vila de Jericoacoara a caminho da praia',
  },
  pedraFurada: {
    src: u('1550242706-96d714afe5f5'),
    alt: 'Pedra Furada, cartão-postal de Jericoacoara',
  },
  beachPalms: {
    src: u('1584720385649-1a18f5ad99c9'),
    alt: 'Praia do litoral cearense com coqueiros e mar calmo',
  },
  jangada: {
    src: u('1735907952058-bd08e6ead24e'),
    alt: 'Jangada e visitantes caminhando na beira-mar no litoral do Ceará',
  },
  kiteSunset: {
    src: u('1753637986497-64145d879a18'),
    alt: 'Kitesurf ao pôr do sol no litoral nordestino',
  },
  sunsetSea: {
    src: u('1693927193025-71dcd241608e'),
    alt: 'Sol se pondo sobre o mar no litoral nordestino',
  },
  lagoonPalms: {
    src: u('1664128901953-962539306582'),
    alt: 'Lagoa de águas claras com coqueiros e redes',
  },
  lencoisLagoons: {
    src: u('1672271688662-3a03bbb75ec9'),
    alt: 'Lagoas de água cristalina entre as dunas dos Lençóis Maranhenses',
  },
  lencoisWide: {
    src: u('1650623598032-4fddce25b34f'),
    alt: 'Dunas brancas e lagoas azuis dos Lençóis Maranhenses',
  },
  lencoisDunes: {
    src: u('1766488735864-44c313801587'),
    alt: 'Mar de dunas brancas nos Lençóis Maranhenses',
  },
  lencoisAerial: {
    src: u('1602587557627-1281a7b5a9a2'),
    alt: 'Vista aérea de lagoa entre dunas na Rota das Emoções',
  },
  lencoisCurve: {
    src: u('1679338585193-fe2edb9f04a4'),
    alt: 'Lagoa azul-turquesa ao lado de duna de areia branca',
  },
  delta: {
    src: u('1768120102730-8950b74519e2'),
    alt: 'Rios e canais entre bancos de areia a caminho do mar, paisagem do Delta',
  },
  coastAerial: {
    src: u('1701221258513-7f4c7092b6a0'),
    alt: 'Vista aérea de praia cercada por vegetação e dunas na Rota das Emoções',
  },
  cliffs: {
    src: u('1623524160429-e7895627f024'),
    alt: 'Falésias coloridas e mar azul no litoral do Ceará',
  },
  beachRoad: {
    src: u('1647414801539-455597d873fe'),
    alt: 'Faixa de areia e água rasa, caminho pela praia na maré baixa',
  },
  buggyGroup: {
    src: u('1695878868496-fcbd6ef47f57'),
    alt: 'Grupo de buggies off-road percorrendo as dunas',
  },
  buggyPair: {
    src: u('1790289934106-0a3210bb04aa'),
    alt: 'Buggies estacionados em área de dunas durante passeio',
  },
  buggyDune: {
    src: u('1717169022464-1f50760d480e'),
    alt: 'Buggy parado em duna de areia sob céu azul',
  },
  suvDune: {
    src: u('1771062474807-e0bccd9d8486'),
    alt: 'Veículo 4x4 branco descendo uma duna de areia',
  },
  suvConvoy: {
    src: u('1544468607-e7b3e848ff87'),
    alt: 'Comboio de veículos 4x4 em trilha de areia',
  },
  suvDunesGreen: {
    src: u('1757092112289-33fe4c2f21de'),
    alt: 'Veículo 4x4 em caminho de areia entre dunas e vegetação de restinga',
  },
  pickupWhite: {
    src: u('1759213281196-6c5e463b3021'),
    alt: 'Caminhonete 4x4 branca estilo Hilux em estrada de terra',
  },
  boatBeach: {
    src: u('1687218937404-9167192e7eab'),
    alt: 'Barco de pesca na areia de uma praia do Nordeste',
  },
} satisfies Record<string, SiteImage>

export type ImageKey = keyof typeof IMAGES

/** Galeria da página inicial. */
export const GALLERY: ImageKey[] = [
  'sunsetJeri',
  'pedraFurada',
  'lencoisLagoons',
  'buggyGroup',
  'lagoonPalms',
  'delta',
  'lencoisAerial',
  'kiteSunset',
]
