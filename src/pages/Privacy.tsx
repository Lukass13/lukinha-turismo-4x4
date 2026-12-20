import { SITE } from '../config/site'
import { WhatsAppLink } from '../components/WhatsAppLink'

/**
 * Política de privacidade — modelo base. Revise com o responsável jurídico
 * da empresa antes de publicar.
 */
export function Privacy() {
  return (
    <article className="grain py-20 sm:py-24">
      <div className="container-x max-w-3xl">
        <span className="eyebrow">Transparência</span>
        <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Política de Privacidade</h1>
        <div className="mt-10 space-y-8 leading-relaxed text-ink-800/85 [&_h2]:font-sans [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink-900 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
          <p>
            Esta política explica como a {SITE.name} trata as informações dos visitantes deste site, de acordo com a Lei
            Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).
          </p>
          <section>
            <h2>1. Quais dados coletamos</h2>
            <p className="mt-2">
              O formulário de orçamento não armazena dados no site: as informações digitadas (nome, serviço, data, número
              de pessoas e observações) são usadas apenas para montar uma mensagem que você mesmo envia pelo WhatsApp.
            </p>
            <p className="mt-2">
              Com o seu consentimento, podemos usar cookies de medição (Google Analytics) e de publicidade (Google Ads),
              gerenciados pelo Google Tag Manager, para entender o uso do site e o desempenho dos anúncios.
            </p>
          </section>
          <section>
            <h2>2. Para que usamos</h2>
            <ul className="mt-2">
              <li>Responder pedidos de orçamento e organizar reservas;</li>
              <li>Medir audiência e melhorar o site;</li>
              <li>Avaliar o resultado de campanhas de anúncios.</li>
            </ul>
          </section>
          <section>
            <h2>3. Cookies e consentimento</h2>
            <p className="mt-2">
              Os cookies de medição e publicidade ficam desativados até que você clique em “Aceitar” no aviso de cookies.
              Você pode mudar sua escolha a qualquer momento limpando os dados de navegação deste site.
            </p>
          </section>
          <section>
            <h2>4. Compartilhamento</h2>
            <p className="mt-2">
              Não vendemos dados pessoais. As conversas acontecem no WhatsApp (Meta) e as métricas são processadas pelo
              Google, de acordo com as políticas dessas empresas.
            </p>
          </section>
          <section>
            <h2>5. Seus direitos</h2>
            <p className="mt-2">
              Você pode solicitar acesso, correção ou exclusão dos seus dados a qualquer momento pelos nossos canais de
              atendimento{SITE.email ? <> ou pelo e-mail <a className="font-semibold text-lagoon-700 underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></> : null}.
            </p>
          </section>
          <WhatsAppLink location="privacy" variant="outline-dark">
            Falar com a {SITE.shortName}
          </WhatsAppLink>
        </div>
      </div>
    </article>
  )
}
