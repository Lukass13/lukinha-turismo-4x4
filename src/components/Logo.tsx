type Props = {
  className?: string
  /** Largura exibida, para o navegador escolher o arquivo certo. */
  sizes?: string
  /** true no cabeçalho (carrega com prioridade). */
  priority?: boolean
}

/**
 * Logo oficial da Lukinha Turismo 4x4 (fundo transparente).
 * Arquivos em /public/images/logo-*.webp — para trocar a logo, substitua esses arquivos.
 */
export function Logo({ className = 'h-16 w-auto', sizes = '128px', priority = false }: Props) {
  return (
    <img
      src="/images/logo-320.webp"
      srcSet="/images/logo-320.webp 320w, /images/logo-640.webp 640w, /images/logo-1200.webp 1200w"
      sizes={sizes}
      width={1471}
      height={916}
      alt="Lukinha Turismo 4x4"
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={className}
    />
  )
}
