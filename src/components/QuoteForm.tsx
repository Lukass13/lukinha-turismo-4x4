import { useEffect, useId, useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
import { PASSEIOS, SERVICES, TRANSFERS } from '../data/services'
import { track } from '../lib/analytics'
import { quoteMessage, whatsappUrl } from '../lib/whatsapp'
import { WhatsAppIcon } from './Icons'

const OTHER = 'Outro / roteiro personalizado'
const PEOPLE = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Mais de 10']

type Props = { defaultService?: string; formName?: string }

/**
 * Formulário de orçamento: não envia dados para nenhum servidor.
 * Ao enviar, monta a mensagem e abre o WhatsApp da empresa.
 */
export function QuoteForm({ defaultService = '', formName = 'orcamento' }: Props) {
  const uid = useId()
  const [name, setName] = useState('')
  const [service, setService] = useState(defaultService)
  const [date, setDate] = useState('')
  const [people, setPeople] = useState('2')
  const [notes, setNotes] = useState('')
  const [minDate, setMinDate] = useState<string>()
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  useEffect(() => setService(defaultService), [defaultService])

  // Data mínima = hoje (calculada só no navegador para não divergir do HTML pré-renderizado).
  useEffect(() => {
    const d = new Date()
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
    setMinDate(d.toISOString().slice(0, 10))
  }, [])

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (name.trim().length < 2) return setError('Informe seu nome.')
    if (!service) return setError('Escolha o serviço desejado.')
    setError('')

    const svc = SERVICES.find((s) => s.waName === service)
    track('generate_lead', {
      form_name: formName,
      service_name: service,
      service_category: svc?.category ?? 'outro',
      people,
    })

    const url = whatsappUrl(quoteMessage({ name: name.trim(), service, date, people, notes }))
    // (com "noopener" o window.open sempre retorna null, por isso o opener é zerado manualmente)
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url
    setSent(true)
  }

  const field =
    'mt-2 block w-full rounded-xl border-0 bg-white px-4 py-3.5 text-[0.97rem] text-ink-900 ring-1 ring-ink-900/12 transition placeholder:text-ink-700/45 focus:ring-2 focus:ring-lagoon-500 focus:outline-none'
  const label = 'text-sm font-bold text-ink-900'

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" aria-describedby={`${uid}-help`}>
      <p id={`${uid}-help`} className="sr-only">
        Ao enviar, o WhatsApp será aberto com a sua mensagem pronta.
      </p>
      <div className="sm:col-span-2">
        <label htmlFor={`${uid}-name`} className={label}>
          Nome
        </label>
        <input
          id={`${uid}-name`}
          name="nome"
          type="text"
          autoComplete="name"
          required
          placeholder="Seu nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={field}
        />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${uid}-service`} className={label}>
          Serviço
        </label>
        <select
          id={`${uid}-service`}
          name="servico"
          required
          value={service}
          onChange={(e) => setService(e.target.value)}
          className={field}
        >
          <option value="" disabled>
            Selecione um transfer ou passeio
          </option>
          <optgroup label="Transfers">
            {TRANSFERS.map((s) => (
              <option key={s.slug} value={s.waName}>
                {s.title}
              </option>
            ))}
          </optgroup>
          <optgroup label="Passeios">
            {PASSEIOS.map((s) => (
              <option key={s.slug} value={s.waName}>
                {s.title}
              </option>
            ))}
          </optgroup>
          <option value={OTHER}>{OTHER}</option>
        </select>
      </div>
      <div>
        <label htmlFor={`${uid}-date`} className={label}>
          Data
        </label>
        <input
          id={`${uid}-date`}
          name="data"
          type="date"
          min={minDate}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className={field}
        />
      </div>
      <div>
        <label htmlFor={`${uid}-people`} className={label}>
          Número de pessoas
        </label>
        <select
          id={`${uid}-people`}
          name="pessoas"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
          className={field}
        >
          {PEOPLE.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${uid}-notes`} className={label}>
          Observações <span className="font-normal text-ink-700/60">(opcional)</span>
        </label>
        <textarea
          id={`${uid}-notes`}
          name="observacoes"
          rows={3}
          placeholder="Horário do voo, crianças, quantidade de malas, hotel..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={`${field} resize-y`}
        />
      </div>

      <div className="sm:col-span-2">
        {error && (
          <p role="alert" className="mb-3 text-sm font-semibold text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-whatsapp px-7 py-4 font-bold text-ink-950 shadow-soft transition-colors hover:bg-whatsapp-dark hover:text-white"
        >
          <WhatsAppIcon className="h-5 w-5" />
          Enviar e falar no WhatsApp
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
        <p className="mt-3 text-center text-xs text-ink-700/65" role="status">
          {sent
            ? 'Pronto! Se o WhatsApp não abriu, verifique se o navegador bloqueou a nova janela.'
            : 'Seus dados vão direto para o nosso WhatsApp — não ficam salvos no site.'}
        </p>
      </div>
    </form>
  )
}
