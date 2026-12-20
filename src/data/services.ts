import type { ImageKey } from './images'

/**
 * ============================================================
 *  SERVIÇOS — transfers e passeios.
 * ============================================================
 *  Nenhum preço ou condição comercial foi definido aqui: o valor é
 *  sempre informado pelo WhatsApp. Tempos de viagem são estimativas
 *  e podem variar com rota, maré e paradas — revise antes de publicar.
 */

export type ServiceCategory = 'transfer' | 'passeio'

export type Service = {
  slug: string
  category: ServiceCategory
  /** Agrupamento na listagem. */
  group: 'chegada' | 'rota-das-emocoes' | 'modalidade' | 'passeio'
  title: string
  /** Frase curta usada nos cards. */
  tagline: string
  /** Rótulos dos chips (tempo, veículo...). */
  duration: string
  vehicle: string
  image: ImageKey
  /** Texto de apresentação da página do serviço. */
  intro: string[]
  /** Etapas do roteiro. */
  route: { title: string; text: string }[]
  included: string[]
  toConfirm: string[]
  goodToKnow: string[]
  faq: { q: string; a: string }[]
  seoTitle: string
  seoDescription: string
  /** Nome usado na mensagem pré-preenchida do WhatsApp. */
  waName: string
}

const TO_CONFIRM_TRANSFER = [
  'Valor e forma de pagamento (informados no WhatsApp)',
  'Taxa de Turismo Sustentável (TTS) de Jericoacoara, paga à parte pelo visitante',
  'Alimentação e paradas extras durante o trajeto',
]

const TO_CONFIRM_PASSEIO = [
  'Valor e forma de pagamento (informados no WhatsApp)',
  'Alimentação, bebidas e consumação em barracas e restaurantes',
  'Ingressos, travessias e atividades opcionais nas paradas',
]

export const SERVICES: Service[] = [
  // ───────────────────────── TRANSFERS ─────────────────────────
  {
    slug: 'fortaleza-jericoacoara',
    category: 'transfer',
    group: 'chegada',
    title: 'Fortaleza ⇄ Jericoacoara',
    tagline: 'Do aeroporto ou hotel em Fortaleza até a porta da sua pousada em Jeri.',
    duration: 'Aprox. 4h30 a 5h',
    vehicle: 'Hilux ou SW4 com ar',
    image: 'suvDunesGreen',
    intro: [
      'O trajeto mais procurado por quem chega ao Ceará. Saímos do aeroporto Pinto Martins ou do seu hotel em Fortaleza e seguimos pela rodovia até a região de Jijoca, onde o último trecho é feito em 4x4 pelas areias até a Vila de Jericoacoara.',
      'Viagem confortável, com espaço para bagagem e parada combinada no caminho. Ideal para famílias e grupos que querem chegar descansados.',
    ],
    route: [
      { title: 'Embarque em Fortaleza', text: 'Recepção no aeroporto ou no seu hotel, no horário combinado.' },
      { title: 'Rodovia até Jijoca', text: 'Trecho asfaltado com parada para descanso, banheiro e lanche.' },
      { title: 'Trecho final em 4x4', text: 'Entrada no Parque Nacional pelas areias até a Vila de Jericoacoara.' },
      { title: 'Desembarque na pousada', text: 'Deixamos você na porta da hospedagem (ou no ponto permitido mais próximo).' },
    ],
    included: ['Motorista condutor local', 'Veículo 4x4 com ar-condicionado', 'Espaço para bagagem', 'Embarque e desembarque combinados'],
    toConfirm: TO_CONFIRM_TRANSFER,
    goodToKnow: [
      'Informe o número do voo para acompanharmos o horário de chegada.',
      'Avise a quantidade de malas e se haverá pranchas ou equipamentos.',
      'Viajando com crianças? Informe as idades na cotação.',
    ],
    faq: [
      { q: 'Vocês buscam no aeroporto de Fortaleza?', a: 'Sim. O ponto de embarque — aeroporto ou hotel — é combinado no atendimento pelo WhatsApp.' },
      { q: 'O trecho final é feito em 4x4?', a: 'Sim. O acesso à Vila de Jericoacoara é feito pelas areias, com veículo adequado para o percurso.' },
      { q: 'Posso fazer a volta Jericoacoara → Fortaleza?', a: 'Pode. O transfer funciona nos dois sentidos — basta informar as datas de ida e volta.' },
    ],
    seoTitle: 'Transfer Fortaleza para Jericoacoara em 4x4',
    seoDescription:
      'Transfer de Fortaleza para Jericoacoara em Hilux ou SW4 com ar-condicionado. Embarque no aeroporto ou hotel e desembarque na pousada. Peça seu orçamento no WhatsApp.',
    waName: 'Transfer Fortaleza ⇄ Jericoacoara',
  },
  {
    slug: 'aeroporto-jericoacoara-jjd',
    category: 'transfer',
    group: 'chegada',
    title: 'Aeroporto de Jericoacoara (JJD) ⇄ Jeri',
    tagline: 'Recepção no desembarque do Aeroporto Regional de Jericoacoara até a vila.',
    duration: 'Aprox. 40 a 50 min',
    vehicle: 'Hilux ou SW4 com ar',
    image: 'coastAerial',
    intro: [
      'Chegou pelo Aeroporto Regional de Jericoacoara (JJD), em Cruz? Esperamos você no desembarque e seguimos direto para a Vila de Jericoacoara, com o trecho final pelas areias em 4x4.',
      'É o jeito mais rápido de começar as férias: sem fila, sem procurar transporte e com a bagagem bem acomodada.',
    ],
    route: [
      { title: 'Recepção no desembarque', text: 'Acompanhamos o horário do seu voo e aguardamos na saída.' },
      { title: 'Estrada até a região de Jijoca', text: 'Trajeto curto e confortável, com ar-condicionado.' },
      { title: 'Chegada em Jeri pelas areias', text: 'Trecho final em 4x4 até a sua pousada.' },
    ],
    included: ['Motorista condutor local', 'Veículo 4x4 com ar-condicionado', 'Espaço para bagagem', 'Acompanhamento do voo'],
    toConfirm: TO_CONFIRM_TRANSFER,
    goodToKnow: [
      'Envie o número do voo e o horário previsto de chegada.',
      'Também fazemos o caminho de volta, da pousada ao aeroporto.',
    ],
    faq: [
      { q: 'E se o meu voo atrasar?', a: 'Com o número do voo acompanhamos a chegada. Os detalhes de espera são combinados no atendimento.' },
      { q: 'Tem transfer de volta para o aeroporto?', a: 'Sim. Informe a data e o horário do voo de volta para combinarmos a saída da pousada.' },
    ],
    seoTitle: 'Transfer Aeroporto de Jericoacoara (JJD) para Jeri',
    seoDescription:
      'Transfer do Aeroporto Regional de Jericoacoara (JJD) até a Vila de Jericoacoara em 4x4 com ar. Recepção no desembarque. Solicite orçamento pelo WhatsApp.',
    waName: 'Transfer Aeroporto de Jericoacoara (JJD) ⇄ Jeri',
  },
  {
    slug: 'transfer-privativo',
    category: 'transfer',
    group: 'modalidade',
    title: 'Transfer privativo',
    tagline: 'Veículo exclusivo para você, sua família ou seu grupo, no horário que preferir.',
    duration: 'Conforme o trecho',
    vehicle: 'Hilux, SW4 ou buggy',
    image: 'suvConvoy',
    intro: [
      'No transfer privativo o veículo é só do seu grupo. Você escolhe o horário de saída, as paradas no caminho e viaja com total privacidade e conforto.',
      'Disponível para todos os nossos trechos: Fortaleza, Aeroporto de Jericoacoara (JJD), Barreirinhas, Parnaíba, Barra Grande e outros destinos sob consulta.',
    ],
    route: [
      { title: 'Você escolhe o trecho', text: 'Informe origem, destino, data e número de pessoas.' },
      { title: 'Horário sob medida', text: 'A saída é marcada de acordo com o seu voo ou programação.' },
      { title: 'Viagem exclusiva', text: 'Sem outros passageiros e com paradas combinadas.' },
    ],
    included: ['Veículo exclusivo para o grupo', 'Motorista condutor local', 'Horário de saída flexível', 'Paradas combinadas no trajeto'],
    toConfirm: TO_CONFIRM_TRANSFER,
    goodToKnow: [
      'Ótima opção para famílias, casais em lua de mel e grupos com muita bagagem.',
      'Dá para combinar transfer e passeio no mesmo dia — pergunte no WhatsApp.',
    ],
    faq: [
      { q: 'Qual a diferença para o compartilhado?', a: 'No privativo o veículo é exclusivo do seu grupo e o horário é seu. No compartilhado você divide a viagem com outros passageiros em horários definidos.' },
      { q: 'Quantas pessoas cabem?', a: 'Depende do veículo. Informe o número de pessoas e malas para indicarmos a melhor opção.' },
    ],
    seoTitle: 'Transfer privativo em Jericoacoara',
    seoDescription:
      'Transfer privativo para Jericoacoara, Fortaleza, Barreirinhas, Parnaíba e Barra Grande. Veículo exclusivo, horário flexível e motorista local. Orçamento no WhatsApp.',
    waName: 'Transfer privativo',
  },
  {
    slug: 'transfer-compartilhado',
    category: 'transfer',
    group: 'modalidade',
    title: 'Transfer compartilhado',
    tagline: 'Viagem dividida com outros passageiros: prática e econômica.',
    duration: 'Horários definidos',
    vehicle: 'Veículo 4x4 com ar',
    image: 'pickupWhite',
    intro: [
      'O transfer compartilhado é a forma prática de ir e voltar de Jericoacoara dividindo o veículo com outros viajantes, em horários de saída pré-definidos.',
      'Consulte no WhatsApp os trechos e horários disponíveis para a sua data.',
    ],
    route: [
      { title: 'Consulte a disponibilidade', text: 'Informe trecho, data e número de pessoas.' },
      { title: 'Confirme o horário', text: 'Indicamos a saída compartilhada mais próxima da sua programação.' },
      { title: 'Embarque no ponto combinado', text: 'Ponto de encontro informado na confirmação da reserva.' },
    ],
    included: ['Assento no veículo compartilhado', 'Motorista condutor local', 'Bagagem conforme combinado na reserva'],
    toConfirm: [...TO_CONFIRM_TRANSFER, 'Trechos e horários disponíveis para a data'],
    goodToKnow: [
      'Recomendado para quem viaja sozinho, em casal ou com pouca bagagem.',
      'Reserve com antecedência em feriados e alta temporada.',
    ],
    faq: [
      { q: 'Quais trechos têm transfer compartilhado?', a: 'A disponibilidade varia conforme data e demanda. Consulte no WhatsApp para o seu trecho.' },
      { q: 'Posso levar prancha ou bagagem extra?', a: 'Informe na cotação para confirmarmos o espaço disponível no veículo.' },
    ],
    seoTitle: 'Transfer compartilhado para Jericoacoara',
    seoDescription:
      'Transfer compartilhado para Jericoacoara com horários definidos e motorista local. Consulte trechos e disponibilidade pelo WhatsApp.',
    waName: 'Transfer compartilhado',
  },
  {
    slug: 'jericoacoara-barreirinhas',
    category: 'transfer',
    group: 'rota-das-emocoes',
    title: 'Jericoacoara ⇄ Barreirinhas',
    tagline: 'De Jeri aos Lençóis Maranhenses pela Rota das Emoções.',
    duration: 'Aprox. 7 a 8h',
    vehicle: 'Hilux ou SW4 com ar',
    image: 'lencoisLagoons',
    intro: [
      'Barreirinhas é a porta de entrada dos Lençóis Maranhenses. O trajeto saindo de Jericoacoara atravessa o Ceará, o Piauí e o Maranhão — é o percurso completo da Rota das Emoções.',
      'Viagem longa feita com conforto, paradas programadas e a possibilidade de combinar o caminho por praias ou por asfalto, conforme as condições do dia.',
    ],
    route: [
      { title: 'Saída de Jericoacoara', text: 'Embarque na sua pousada pela manhã, no horário combinado.' },
      { title: 'Travessia pelo Piauí', text: 'Passagem pela região de Parnaíba, com parada para descanso.' },
      { title: 'Chegada ao Maranhão', text: 'Desembarque na sua hospedagem em Barreirinhas.' },
    ],
    included: ['Motorista condutor local', 'Veículo 4x4 com ar-condicionado', 'Espaço para bagagem', 'Paradas para descanso'],
    toConfirm: TO_CONFIRM_TRANSFER,
    goodToKnow: [
      'Também fazemos o sentido inverso: Barreirinhas → Jericoacoara.',
      'Pode ser combinado com uma parada no Delta do Parnaíba — consulte.',
    ],
    faq: [
      { q: 'O caminho é por praia ou asfalto?', a: 'Depende das condições do dia e da preferência do grupo. Combinamos a melhor rota no atendimento.' },
      { q: 'Dá para parar no caminho?', a: 'Sim. As paradas para descanso fazem parte da viagem e outras podem ser combinadas.' },
    ],
    seoTitle: 'Transfer Jericoacoara para Barreirinhas (Lençóis Maranhenses)',
    seoDescription:
      'Transfer de Jericoacoara para Barreirinhas, nos Lençóis Maranhenses, pela Rota das Emoções. Veículo 4x4 com ar e motorista local. Peça orçamento no WhatsApp.',
    waName: 'Transfer Jericoacoara ⇄ Barreirinhas',
  },
  {
    slug: 'jericoacoara-parnaiba',
    category: 'transfer',
    group: 'rota-das-emocoes',
    title: 'Jericoacoara ⇄ Parnaíba',
    tagline: 'Rumo ao Delta do Parnaíba, no litoral do Piauí.',
    duration: 'Aprox. 3h30 a 4h',
    vehicle: 'Hilux ou SW4 com ar',
    image: 'delta',
    intro: [
      'Parnaíba é a base para conhecer o Delta do Parnaíba, um dos únicos deltas em mar aberto das Américas. O transfer liga Jericoacoara à cidade com conforto e segurança.',
      'O trajeto pode ser feito por asfalto ou, em algumas condições, por trechos de praia — combinamos com você.',
    ],
    route: [
      { title: 'Saída de Jericoacoara', text: 'Embarque na pousada no horário combinado.' },
      { title: 'Litoral oeste do Ceará', text: 'Passagem pela região de Camocim rumo à divisa com o Piauí.' },
      { title: 'Chegada a Parnaíba', text: 'Desembarque na sua hospedagem em Parnaíba.' },
    ],
    included: ['Motorista condutor local', 'Veículo 4x4 com ar-condicionado', 'Espaço para bagagem'],
    toConfirm: TO_CONFIRM_TRANSFER,
    goodToKnow: ['Também atendemos o sentido Parnaíba → Jericoacoara.', 'Os passeios de barco no Delta são contratados à parte.'],
    faq: [
      { q: 'Vocês fazem o passeio de barco no Delta?', a: 'O transfer leva até Parnaíba. Podemos orientar sobre o passeio no Delta durante o atendimento.' },
    ],
    seoTitle: 'Transfer Jericoacoara para Parnaíba (Delta do Parnaíba)',
    seoDescription:
      'Transfer de Jericoacoara para Parnaíba, porta de entrada do Delta do Parnaíba. Veículo 4x4 com ar-condicionado e motorista local. Orçamento pelo WhatsApp.',
    waName: 'Transfer Jericoacoara ⇄ Parnaíba',
  },
  {
    slug: 'jericoacoara-barra-grande',
    category: 'transfer',
    group: 'rota-das-emocoes',
    title: 'Jericoacoara ⇄ Barra Grande',
    tagline: 'Até a vila de Barra Grande, paraíso do kitesurf no Piauí.',
    duration: 'Aprox. 3h',
    vehicle: 'Hilux ou SW4 com ar',
    image: 'kiteSunset',
    intro: [
      'Barra Grande, no litoral do Piauí, é famosa pelos ventos constantes, pelo kitesurf e pelo clima tranquilo de vila. O transfer liga Jericoacoara a Barra Grande com conforto.',
      'Perfeito para quem está fazendo a Rota das Emoções ou para kitesurfistas que querem velejar nos dois destinos.',
    ],
    route: [
      { title: 'Saída de Jericoacoara', text: 'Embarque na pousada no horário combinado.' },
      { title: 'Litoral oeste e divisa com o Piauí', text: 'Trajeto pela região de Camocim e Chaval.' },
      { title: 'Chegada a Barra Grande', text: 'Desembarque na sua hospedagem.' },
    ],
    included: ['Motorista condutor local', 'Veículo 4x4 com ar-condicionado', 'Espaço para bagagem'],
    toConfirm: [...TO_CONFIRM_TRANSFER, 'Transporte de equipamentos de kitesurf (informe na cotação)'],
    goodToKnow: ['Leva equipamento de kite? Informe o volume para reservarmos o espaço.', 'Também fazemos Barra Grande → Jericoacoara.'],
    faq: [
      { q: 'Cabe equipamento de kitesurf?', a: 'Informe a quantidade de equipamentos na cotação para indicarmos o veículo adequado.' },
    ],
    seoTitle: 'Transfer Jericoacoara para Barra Grande (PI)',
    seoDescription:
      'Transfer de Jericoacoara para Barra Grande, no Piauí. Veículo 4x4 com ar, espaço para bagagem e equipamentos de kitesurf. Peça orçamento no WhatsApp.',
    waName: 'Transfer Jericoacoara ⇄ Barra Grande',
  },

  // ───────────────────────── PASSEIOS ─────────────────────────
  {
    slug: 'passeio-de-buggy',
    category: 'passeio',
    group: 'passeio',
    title: 'Passeio de buggy',
    tagline: 'O jeito clássico de explorar dunas, lagoas e praias de Jeri, com vento no rosto.',
    duration: 'Conforme o roteiro',
    vehicle: 'Buggy',
    image: 'buggyGroup',
    intro: [
      'Andar de buggy pelas dunas é uma das experiências mais marcantes de Jericoacoara. Você escolhe o roteiro — Rota Leste, Rota Oeste ou um passeio personalizado — e o motorista local conduz por dunas, lagoas e praias.',
      'Ideal para casais e pequenos grupos que querem aventura e liberdade, com paradas para banho e fotos.',
    ],
    route: [
      { title: 'Escolha o roteiro', text: 'Leste, Oeste ou personalizado — indicamos o melhor para o seu dia.' },
      { title: 'Saída da sua pousada', text: 'Buscamos você no horário combinado.' },
      { title: 'Dunas, lagoas e praias', text: 'Paradas para banho, fotos e descanso ao longo do caminho.' },
      { title: 'Retorno à vila', text: 'Deixamos você de volta na pousada.' },
    ],
    included: ['Buggy com motorista condutor local', 'Paradas do roteiro escolhido', 'Busca e retorno na pousada'],
    toConfirm: TO_CONFIRM_PASSEIO,
    goodToKnow: ['Leve protetor solar, óculos de sol, chapéu e roupa de banho.', 'Proteja celulares e câmeras da areia.'],
    faq: [
      { q: 'Buggy ou 4x4: qual escolher?', a: 'O buggy é aberto e mais aventureiro; o 4x4 (Hilux/SW4) tem ar-condicionado e mais conforto, ótimo para famílias e dias de sol forte.' },
      { q: 'Quantas pessoas vão por buggy?', a: 'Depende do modelo. Informe o tamanho do grupo e indicamos quantos veículos são necessários.' },
    ],
    seoTitle: 'Passeio de buggy em Jericoacoara',
    seoDescription:
      'Passeio de buggy em Jericoacoara pelas dunas, lagoas e praias, com motorista local. Rota Leste, Rota Oeste ou roteiro personalizado. Orçamento no WhatsApp.',
    waName: 'Passeio de buggy',
  },
  {
    slug: 'passeio-4x4',
    category: 'passeio',
    group: 'passeio',
    title: 'Passeio 4x4 (Hilux e SW4)',
    tagline: 'Os mesmos cenários de Jeri com ar-condicionado e todo o conforto.',
    duration: 'Conforme o roteiro',
    vehicle: 'Hilux ou SW4 com ar',
    image: 'suvDune',
    intro: [
      'O passeio em 4x4 leva você aos principais roteiros de Jericoacoara a bordo de Hilux ou SW4, com ar-condicionado, bancos confortáveis e proteção do sol e do vento.',
      'Excelente escolha para famílias com crianças, idosos e grupos que preferem conforto sem abrir mão da aventura.',
    ],
    route: [
      { title: 'Escolha o roteiro', text: 'Rota Leste, Rota Oeste ou passeio personalizado.' },
      { title: 'Saída da sua pousada', text: 'Embarque no horário combinado.' },
      { title: 'Paradas do roteiro', text: 'Lagoas, praias e mirantes com tempo para aproveitar.' },
      { title: 'Retorno confortável', text: 'De volta à pousada com ar-condicionado.' },
    ],
    included: ['Veículo 4x4 (Hilux ou SW4) com ar', 'Motorista condutor local', 'Paradas do roteiro escolhido', 'Busca e retorno na pousada'],
    toConfirm: TO_CONFIRM_PASSEIO,
    goodToKnow: ['Informe se há crianças pequenas para planejarmos o conforto de todos.', 'Leve roupa de banho, toalha e protetor solar.'],
    faq: [
      { q: 'O 4x4 faz os mesmos roteiros do buggy?', a: 'Sim, os principais roteiros podem ser feitos em 4x4. Confirmamos as paradas no atendimento.' },
    ],
    seoTitle: 'Passeio 4x4 em Jericoacoara (Hilux e SW4)',
    seoDescription:
      'Passeio 4x4 em Jericoacoara a bordo de Hilux ou SW4 com ar-condicionado. Conforto para famílias e grupos. Solicite orçamento pelo WhatsApp.',
    waName: 'Passeio 4x4 (Hilux/SW4)',
  },
  {
    slug: 'rota-leste',
    category: 'passeio',
    group: 'passeio',
    title: 'Rota Leste',
    tagline: 'Árvore da Preguiça, Praia do Preá, Lagoa Azul e Lagoa do Paraíso.',
    duration: 'Aprox. 6h',
    vehicle: 'Buggy ou 4x4',
    image: 'lagoonPalms',
    intro: [
      'A Rota Leste é o passeio das lagoas de águas cristalinas. O roteiro passa por ícones como a Árvore da Preguiça, a Praia do Preá — point do kitesurf — e termina nas famosas Lagoa Azul e Lagoa do Paraíso, com redes dentro d’água.',
      'Pode ser feito de buggy ou em 4x4 com ar-condicionado.',
    ],
    route: [
      { title: 'Árvore da Preguiça', text: 'A árvore moldada pelo vento, um dos símbolos de Jeri.' },
      { title: 'Praia do Preá', text: 'Paraíso do kitesurf com mar aberto e muito vento.' },
      { title: 'Lagoa Azul', text: 'Águas claras e calmas para um bom banho.' },
      { title: 'Lagoa do Paraíso', text: 'As famosas redes e balanços dentro da lagoa.' },
    ],
    included: ['Motorista condutor local', 'Veículo escolhido (buggy ou 4x4)', 'Paradas do roteiro', 'Busca e retorno na pousada'],
    toConfirm: TO_CONFIRM_PASSEIO,
    goodToKnow: ['A ordem das paradas pode mudar conforme maré e horário.', 'Leve roupa de banho, toalha e protetor solar.'],
    faq: [
      { q: 'Dá para tomar banho nas lagoas?', a: 'Sim! As lagoas são o ponto alto da Rota Leste.' },
      { q: 'Quanto tempo dura?', a: 'Em geral cerca de 6 horas, com tempo para aproveitar cada parada. Confirmamos no atendimento.' },
    ],
    seoTitle: 'Passeio Rota Leste em Jericoacoara — Lagoa do Paraíso',
    seoDescription:
      'Passeio Rota Leste em Jericoacoara: Árvore da Preguiça, Praia do Preá, Lagoa Azul e Lagoa do Paraíso, de buggy ou 4x4. Peça orçamento no WhatsApp.',
    waName: 'Passeio Rota Leste',
  },
  {
    slug: 'rota-oeste',
    category: 'passeio',
    group: 'passeio',
    title: 'Rota Oeste',
    tagline: 'Mangue Seco, Rio Guriú, travessia de balsa e as dunas de Tatajuba.',
    duration: 'Aprox. 6 a 8h',
    vehicle: 'Buggy ou 4x4',
    image: 'beachRoad',
    intro: [
      'A Rota Oeste é o lado mais selvagem de Jeri: praias desertas, mangue, travessia de balsa pelo Rio Guriú e o vilarejo de Tatajuba, com suas dunas e a lagoa com redes e restaurantes à beira d’água.',
      'Um dia inteiro de paisagens diferentes, de buggy ou em 4x4.',
    ],
    route: [
      { title: 'Mangue Seco', text: 'Paisagem de mangue e praia na saída de Jeri.' },
      { title: 'Rio Guriú', text: 'Travessia de balsa e opção de ver cavalos-marinhos (atividade opcional).' },
      { title: 'Dunas de Tatajuba', text: 'Grandes dunas e vista do vilarejo.' },
      { title: 'Lagoa de Tatajuba', text: 'Parada para banho e almoço à beira da lagoa.' },
    ],
    included: ['Motorista condutor local', 'Veículo escolhido (buggy ou 4x4)', 'Paradas do roteiro', 'Busca e retorno na pousada'],
    toConfirm: [...TO_CONFIRM_PASSEIO, 'Travessia de balsa e passeio de canoa no Rio Guriú'],
    goodToKnow: ['Roteiro mais longo: reserve o dia.', 'Leve dinheiro para travessias e atividades opcionais.'],
    faq: [
      { q: 'A balsa está incluída?', a: 'As travessias e atividades opcionais são confirmadas no atendimento, antes da reserva.' },
    ],
    seoTitle: 'Passeio Rota Oeste em Jericoacoara — Tatajuba',
    seoDescription:
      'Passeio Rota Oeste em Jericoacoara: Mangue Seco, Rio Guriú, balsa e dunas de Tatajuba, de buggy ou 4x4 com motorista local. Orçamento no WhatsApp.',
    waName: 'Passeio Rota Oeste',
  },
  {
    slug: 'rota-das-emocoes',
    category: 'passeio',
    group: 'passeio',
    title: 'Rota das Emoções',
    tagline: 'Jericoacoara, Delta do Parnaíba e Lençóis Maranhenses em uma só viagem.',
    duration: 'Vários dias',
    vehicle: 'Hilux ou SW4 com ar',
    image: 'lencoisWide',
    intro: [
      'A Rota das Emoções conecta três estados e três paisagens únicas: Jericoacoara (CE), o Delta do Parnaíba (PI) e os Lençóis Maranhenses (MA). É uma das viagens mais bonitas do Brasil.',
      'Montamos o roteiro com você: trechos, número de dias, paradas e combinação com transfers e passeios locais.',
    ],
    route: [
      { title: 'Jericoacoara (CE)', text: 'Dunas, lagoas e o pôr do sol mais famoso do Ceará.' },
      { title: 'Camocim e litoral oeste', text: 'Praias desertas e travessias no caminho.' },
      { title: 'Delta do Parnaíba (PI)', text: 'Igarapés, ilhas e dunas no único delta em mar aberto das Américas.' },
      { title: 'Lençóis Maranhenses (MA)', text: 'O mar de dunas brancas com lagoas de água doce, a partir de Barreirinhas.' },
    ],
    included: ['Planejamento do roteiro com você', 'Transfers 4x4 entre os destinos', 'Motorista condutor local'],
    toConfirm: [
      'Valor e forma de pagamento (informados no WhatsApp)',
      'Hospedagens, alimentação e passeios locais em cada destino',
      'Número de dias e ordem do roteiro',
    ],
    goodToKnow: [
      'A melhor época para lagoas cheias nos Lençóis costuma ser no meio do ano — consulte.',
      'O roteiro pode ser feito em qualquer sentido.',
    ],
    faq: [
      { q: 'Quantos dias são necessários?', a: 'Depende do ritmo da viagem. Montamos o roteiro conforme os dias disponíveis do seu grupo.' },
      { q: 'Posso fazer só uma parte da rota?', a: 'Pode. Também oferecemos os trechos separados: Jeri ⇄ Parnaíba, Jeri ⇄ Barreirinhas e Jeri ⇄ Barra Grande.' },
    ],
    seoTitle: 'Rota das Emoções: Jericoacoara, Delta e Lençóis Maranhenses',
    seoDescription:
      'Rota das Emoções em 4x4: Jericoacoara, Delta do Parnaíba e Lençóis Maranhenses. Roteiro montado sob medida com motorista local. Orçamento no WhatsApp.',
    waName: 'Rota das Emoções',
  },
]

export const TRANSFERS = SERVICES.filter((s) => s.category === 'transfer')
export const PASSEIOS = SERVICES.filter((s) => s.category === 'passeio')

export const CATEGORY_PATH: Record<ServiceCategory, string> = {
  transfer: '/transfers',
  passeio: '/passeios',
}

export const servicePath = (s: Service) => `${CATEGORY_PATH[s.category]}/${s.slug}`

export const findService = (category: ServiceCategory, slug: string) =>
  SERVICES.find((s) => s.category === category && s.slug === slug)

export const TRANSFER_GROUPS: { id: Service['group']; title: string; subtitle: string }[] = [
  { id: 'chegada', title: 'Chegada em Jeri', subtitle: 'Do aeroporto à porta da pousada' },
  { id: 'modalidade', title: 'Do seu jeito', subtitle: 'Escolha a modalidade de transfer' },
  { id: 'rota-das-emocoes', title: 'Rota das Emoções', subtitle: 'Transfers saindo de Jericoacoara' },
]
