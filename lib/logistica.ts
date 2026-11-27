import { CONTACT_INFO } from '@/lib/constants';

// ---------------------------------------------------------------------------
// Links de contacto com mensagem pré-preenchida (email e WhatsApp existentes)
// ---------------------------------------------------------------------------

export function mailtoHref(subject: string, body: string): string {
  return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function whatsappHref(text: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
}

/**
 * Valida um telemóvel moçambicano (82-87 + 7 dígitos, com ou sem +258/00258) e devolve-o
 * no formato "+258 8X XXX XXXX". Devolve null se o número não for válido.
 */
export function normalizeMozPhone(value: string): string | null {
  const compact = value.replace(/[\s().-]/g, '');
  const match = /^(?:\+|00)?(?:258)?(8[2-7]\d{7})$/.exec(compact);
  if (!match) return null;
  const n = match[1];
  return `+258 ${n.slice(0, 2)} ${n.slice(2, 5)} ${n.slice(5)}`;
}

/** Oferta de lançamento mostrada no topo da página e do formulário. */
export const PILOT_OFFER = 'Piloto gratuito de 7 dias para as primeiras 5 transportadoras';

/** Demonstração interativa do sistema. */
export const DEMO_URL = 'https://demo.movagomz.com';

export const DEMO_MAILTO = mailtoHref(
  'Pedido de demonstração - Logística MOVAGO',
  'Olá, gostaria de conhecer o sistema de logística e rastreio de encomendas da MOVAGO.\n\nEmpresa:\nTipo de carga/transporte:\nCidades/estações onde operamos:\nContacto:'
);

export const DEMO_WHATSAPP = whatsappHref(
  'Olá! Gostaria de conhecer o sistema de logística e rastreio de encomendas da MOVAGO.'
);

export const PARTNER_MAILTO = mailtoHref(
  'Parceria / investimento - Logística MOVAGO',
  'Olá, tenho interesse em conhecer melhor o projecto de logística e rastreio de encomendas da MOVAGO (SaaS).\n\nNome:\nOrganização:\nÁrea de interesse:'
);

// ---------------------------------------------------------------------------
// Conteúdo
// ---------------------------------------------------------------------------

export type IconName =
  | 'qr'
  | 'route'
  | 'user-check'
  | 'bell'
  | 'camera'
  | 'message'
  | 'alert'
  | 'wifi-off'
  | 'shield'
  | 'map-pin'
  | 'package';

export interface LogisticsFeature {
  icon: IconName;
  title: string;
  description: string;
}

export const LOGISTICS_FEATURES: LogisticsFeature[] = [
  {
    icon: 'qr',
    title: 'Código de rastreio único',
    description:
      'Cada encomenda recebe um código no momento da receção. O remetente e o destinatário guardam-no e consultam o estado quando quiserem, sem criar conta.',
  },
  {
    icon: 'route',
    title: 'Percurso completo, com várias paragens',
    description:
      'Cada estação por onde a encomenda passa regista a saída e a próxima paragem. Fica sempre claro onde está e por onde já passou.',
  },
  {
    icon: 'map-pin',
    title: 'Localização GPS opcional',
    description:
      'Quem preenche a encomenda pode, se quiser, registar a localização por GPS, para ter também a posição de onde a encomenda foi registada.',
  },
  {
    icon: 'user-check',
    title: 'Responsável registado em cada troço',
    description:
      'O transportador que leva a encomenda fica registado em cada saída. Se algo correr mal, sabe-se quem a tinha em mãos.',
  },
  {
    icon: 'bell',
    title: 'Aviso de "pode levantar"',
    description:
      'Quando a encomenda chega ao destino, o estado muda para "Pode levantar" e o destinatário pode ser avisado antes da entrega.',
  },
  {
    icon: 'camera',
    title: 'Prova de entrega',
    description:
      'Fotografia e/ou assinatura de quem recebe. A encomenda fica como "Entregue" e o processo fecha com prova registada.',
  },
  {
    icon: 'message',
    title: 'Avisos por WhatsApp e SMS',
    description:
      'Em cada passo, uma mensagem já escrita pronta a enviar ao cliente, a partir do telemóvel de quem trabalha na estação.',
  },
  {
    icon: 'alert',
    title: 'Registo de problemas',
    description:
      'Atraso, dano, extravio ou encomenda não levantada ficam no histórico permanente, como prova em caso de reclamação.',
  },
  {
    icon: 'wifi-off',
    title: 'Funciona mesmo sem internet',
    description:
      'O registo nunca falha por falta de rede: fica guardado e sincroniza sozinho quando há ligação. Há aplicação Android para estações com rede fraca.',
  },
  {
    icon: 'shield',
    title: 'Privacidade para o cliente',
    description:
      'A página pública mostra só o essencial: estado, percurso e a foto da receção. Nunca expõe telefones, valores nem a foto da entrega.',
  },
];

export const LOGISTICS_STEPS = [
  {
    title: 'Receção',
    description:
      'A estação regista remetente, destinatário, destino, descrição e peso, com foto opcional do estado da encomenda. O código de rastreio é escrito no talão e entregue ao remetente.',
  },
  {
    title: 'Saída',
    description:
      'Ao despachar, a estação indica a próxima paragem e quem leva a encomenda neste troço, com notas opcionais sobre a viatura ou a embalagem.',
  },
  {
    title: 'Trânsito e paragens',
    description:
      'Se houver paragens pelo caminho, cada estação recebe e volta a despachar. O percurso e os responsáveis ficam encadeados e visíveis.',
  },
  {
    title: 'Chegada ao destino',
    description:
      'A estação final marca a chegada. O estado passa a "Pode levantar" e o destinatário pode ser avisado por WhatsApp ou SMS.',
  },
  {
    title: 'Entrega com prova',
    description:
      'No levantamento, regista-se foto e/ou assinatura de quem recebe. A encomenda fica "Entregue" e o histórico completo fica guardado.',
  },
] as const;

export const LOGISTICS_AUDIENCES = [
  {
    title: 'Transporte rodoviário de carga',
    description:
      'Camiões e carrinhas com carga completa ou fracionada: registo de cada troço, do transportador responsável e das paragens ao longo da rota.',
  },
  {
    title: 'Transporte ferroviário',
    description:
      'Mercadorias e encomendas entre estações, com chegada, levantamento e entrega registados.',
  },
  {
    title: 'Transporte marítimo e fluvial',
    description:
      'Carga entre portos, cais e embarcações: cada passagem fica registada, com responsável e prova de entrega no destino.',
  },
  {
    title: 'Carga aérea',
    description:
      'Encomendas e carga que seguem de avião e ainda passam por terra: o percurso completo fica num só código.',
  },
  {
    title: 'E-commerce e lojas online',
    description:
      'Lojas que enviam encomendas aos clientes: um código de rastreio por pedido, aviso de chegada e prova de entrega, para menos dúvidas e menos reclamações.',
  },
  {
    title: 'Courier e entregas urbanas',
    description:
      'Distribuição local de última milha, de moto, carrinha ou a pé: cada entrega com responsável registado e confirmação de quem recebeu.',
  },
  {
    title: 'Transporte interurbano e interprovincial',
    description:
      'Operadores que levam encomendas entre cidades e precisam de provar receção, trânsito e entrega.',
  },
  {
    title: 'Distribuição, armazéns e grossistas',
    description:
      'Centros de distribuição e pontos de recolha que recebem, despacham e entregam mercadoria a retalhistas e clientes.',
  },
  {
    title: 'Carga especial',
    description:
      'Contentores, granel, produtos agrícolas, carga refrigerada e outras mercadorias que exigem registo cuidado de cada passagem.',
  },
] as const;

export const SAAS_BENEFITS = [
  {
    title: 'Mais controlo da operação',
    description: 'Cada encomenda tem estado, percurso e responsável sempre visíveis.',
  },
  {
    title: 'Menos disputas e extravios por esclarecer',
    description: 'Fotos, assinaturas e registo de problemas formam um histórico que serve de prova.',
  },
  {
    title: 'Clientes mais informados',
    description:
      'O cliente consulta o estado sozinho com o código, o que alivia o atendimento no balcão e ao telefone.',
  },
  {
    title: 'Sem instalar servidores',
    description:
      'É um serviço online (SaaS): a empresa usa o sistema pelo navegador ou pela aplicação Android, e recebe as melhorias à medida que o produto evolui.',
  },
] as const;

export interface FaqEntry {
  question: string;
  answer: string;
}

export const LOGISTICS_FAQ: FaqEntry[] = [
  {
    question: 'O que é o sistema de logística e rastreio de encomendas da MOVAGO?',
    answer:
      'É um software online (SaaS) que acompanha cada encomenda desde que entra numa estação até ser entregue ao destinatário. Cada encomenda recebe um código de rastreio, e o percurso, os responsáveis e a entrega ficam registados.',
  },
  {
    question: 'Para que tipo de empresas serve?',
    answer:
      'Para qualquer operação em que uma encomenda ou carga passa por vários pontos e responsáveis: empresas de logística e distribuição, pequenas transportadoras, transporte rodoviário, ferroviário, marítimo e aéreo de carga, courier e entregas urbanas, lojas online (e-commerce), transporte interurbano e armazéns.',
  },
  {
    question: 'O cliente precisa de criar conta para rastrear a encomenda?',
    answer:
      'Não. Remetente e destinatário usam apenas o código de rastreio do talão para ver o estado e o percurso da encomenda na página pública de rastreio.',
  },
  {
    question: 'Como é que o cliente é avisado?',
    answer:
      'Em cada passo, quem trabalha na estação pode enviar uma mensagem já escrita por WhatsApp ou SMS, a partir do seu telemóvel.',
  },
  {
    question: 'E se uma estação não tiver internet?',
    answer:
      'O registo fica guardado no dispositivo e sincroniza automaticamente quando houver ligação. Em estações com rede fraca recomenda-se a aplicação Android, que também permite enviar mais tarde as fotografias tiradas sem rede.',
  },
  {
    question: 'O sistema tem localização por GPS?',
    answer:
      'Sim, como opção. Quem preenche a encomenda pode escolher registar a localização por GPS. Não é obrigatório: o rastreio funciona sempre pelo código e pelo registo de cada estação por onde a encomenda passa.',
  },
  {
    question: 'Uma encomenda pode passar por várias estações?',
    answer:
      'Sim. Cada estação por onde passa regista a saída, indicando a próxima paragem e o transportador responsável por esse troço. Assim sabe-se sempre onde está a encomenda e quem a tem.',
  },
  {
    question: 'Serve para lojas online e entregas urbanas?',
    answer:
      'Sim. Uma loja online ou um serviço de courier pode dar a cada pedido um código de rastreio, avisar o cliente por WhatsApp ou SMS e registar a prova de entrega.',
  },
  {
    question: 'Como pedir uma demonstração?',
    answer:
      'Envie-nos um email ou uma mensagem de WhatsApp a partir dos botões desta página, ou use a página de contacto. Respondemos para combinar uma demonstração adaptada à sua operação.',
  },
];

export const TRACKING_FAQ: FaqEntry[] = [
  {
    question: 'Como rastrear uma encomenda em Moçambique com a MOVAGO?',
    answer:
      'Abra a página de rastreio, escreva o código que está no talão entregue pelo remetente e consulte o estado e o percurso da encomenda.',
  },
  {
    question: 'Onde encontro o código de rastreio?',
    answer:
      'O código é entregue ao remetente no talão, no momento em que a encomenda é recebida na estação. Peça-o ao remetente se for o destinatário.',
  },
  {
    question: 'Preciso de criar conta?',
    answer: 'Não. Basta o código de rastreio.',
  },
  {
    question: 'O que significa "Pode levantar"?',
    answer:
      'Significa que a encomenda já chegou à estação de destino e pode ser levantada. Depois do levantamento, a encomenda passa a "Entregue".',
  },
  {
    question: 'Que informação é mostrada na página pública?',
    answer:
      'O estado da encomenda, por onde já passou, o remetente, o destinatário com o nome parcialmente escondido e, quando existe, a foto da encomenda na receção. Por privacidade, nunca são mostrados telefones, valores, peso nem a foto da entrega.',
  },
  {
    question: 'O que acontece se a encomenda sofrer atraso, dano ou extravio?',
    answer:
      'A estação regista o problema no histórico da encomenda. Contacte a empresa que enviou a encomenda ou a estação indicada no talão.',
  },
];

export const TRANSPORTERS_FAQ: FaqEntry[] = [
  {
    question: 'Preciso de equipamento especial para usar o sistema?',
    answer:
      'Não. O sistema funciona no navegador do computador ou do telemóvel, e há aplicação Android para estações com rede fraca.',
  },
  {
    question: 'Posso registar encomendas que passam por várias paragens?',
    answer:
      'Sim. Cada estação regista a saída com a próxima paragem e o transportador do troço, e o percurso fica encadeado.',
  },
  {
    question: 'Como fica registado quem transportou cada encomenda?',
    answer:
      'Em cada saída escreve-se o nome do transportador, que fica como responsável pela encomenda até à estação seguinte.',
  },
  {
    question: 'O sistema serve para que tipos de carga e de transporte?',
    answer:
      'Para vários: rodoviário, ferroviário, marítimo e fluvial, aéreo, courier e entregas urbanas, e-commerce, distribuição e carga especial. O modelo é o mesmo para qualquer operação em que a carga passa de ponto em ponto: receção, saída, chegada e entrega.',
  },
  {
    question: 'Como começo?',
    answer:
      'Peça uma demonstração por email ou WhatsApp. Conversamos sobre a sua operação e mostramos como o sistema se adapta.',
  },
];
