export const SITE_URL = 'https://movagomz.com';
export const SITE_NAME = 'MOVAGO';
export const SITE_TAGLINE = 'Move smarter. Move with MOVAGO.';

// Contact Information
export const CONTACT_INFO = {
  email: 'movago@outlook.pt',
  phone: '+258 86 318 1415',
  location: 'Maputo',
  whatsapp: '258863181415',
} as const;

// Portal público de rastreio de encomendas (projecto separado, subdomínio próprio)
export const RASTREIO_URL = 'https://rastreio.movagomz.com';

// Canal oficial da MOVAGO no WhatsApp (novidades, dicas e artigos)
export const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029Va8IK6u3bbVDFcPluH2f';

// App QR Code (for app download)
export const APP_QR_CODE = '/images/app-qr-code.png';

// App Store Links
export const APP_STORES = {
  googlePlay: 'https://play.google.com/store/apps/details?id=mz.movagomz.app',
  appStore: null, // Em desenvolvimento
} as const;

export const NAVIGATION = [
  { name: 'Transporte', href: '/transporte' },
  { name: 'Logística', href: '/logistica' },
  { name: 'Sobre', href: '/sobre' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contacto', href: '/contacto' },
] as const;

export const FOOTER_LINKS = {
  transporte: [
    { name: 'Transporte Urbano', href: '/transporte' },
    { name: 'App de Táxi', href: '/taxi' },
    { name: 'Para Passageiros', href: '/passageiros' },
    { name: 'Seja Motorista', href: '/motoristas' },
  ],
  logistica: [
    { name: 'Logística de Encomendas', href: '/logistica' },
    { name: 'Para Transportadoras', href: '/logistica/transportadoras' },
    { name: 'Rastreio de Encomendas', href: '/logistica/rastreio-de-encomendas' },
  ],
  empresa: [
    { name: 'Sobre Nós', href: '/sobre' },
    { name: 'Investidores e Parceiros', href: '/sobre/#investidores' },
    { name: 'Blog', href: '/blog' },
  ],
  legal: [
    { name: 'Privacidade', href: '/privacidade' },
    { name: 'Termos de Uso', href: '/termos' },
    { name: 'FAQ', href: '/faq' },
  ],
  suporte: [
    { name: 'Contacto', href: '/contacto' },
    { name: 'Ajuda', href: '/faq' },
  ],
} as const;

export const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://instagram.com/movago.mz', icon: 'instagram' },
  { name: 'Facebook', href: 'https://facebook.com/movago.mz', icon: 'facebook' },
  { name: 'LinkedIn', href: 'https://linkedin.com/company/movago', icon: 'linkedin' },
  { name: 'WhatsApp', href: `https://wa.me/${CONTACT_INFO.whatsapp}`, icon: 'message-circle' },
] as const;

export const FEATURES = [
  {
    icon: 'map-pin',
    title: 'Rotas em Tempo Real',
    description: 'Veja rotas de transporte público disponíveis em tempo real e encontre opções próximas de si.',
  },
  {
    icon: 'navigation',
    title: 'Escolha de Rotas',
    description: 'Selecione a sua rota e veja todos os transportes públicos disponíveis nesse trajeto.',
  },
  {
    icon: 'clock',
    title: 'Previsões de Chegada',
    description: 'Saiba quando o próximo transporte público chegará ao seu ponto de embarque.',
  },
  {
    icon: 'location-crosshairs',
    title: 'Rastreamento ao Vivo',
    description: 'Acompanhe a localização do transporte em tempo real durante toda a viagem.',
  },
  {
    icon: 'users',
    title: 'Encontre Passageiros',
    description: 'Motoristas encontram passageiros com muita facilidade e optimizam as suas rotas.',
  },
  {
    icon: 'message-circle',
    title: 'Comunicação Direta',
    description: 'Comunique-se com os seus passageiros de forma rápida e ganhe tempo em cada viagem.',
  },
  {
    icon: 'alert-triangle',
    title: 'SOS Integrado',
    description: 'Envie alertas de emergência em tempo real com a sua localização precisa para garantir a sua segurança.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'Como faço para usar a MOVAGO?',
    answer: 'Basta baixar a app, selecionar a sua rota de destino e ver todos os transportes públicos disponíveis. Escolha o carro e acompanhe em tempo real.',
    category: 'general' as const,
  },
  {
    question: 'Como funciona a escolha de rotas?',
    answer: 'Selecione o seu ponto de partida e destino. A app mostrará todas as rotas disponíveis e os transportes públicos nessas rotas.',
    category: 'general' as const,
  },
  {
    question: 'Posso ver a localização do transporte em tempo real?',
    answer: 'Sim! Acompanhe a localização exata do transporte público em tempo real durante toda a viagem.',
    category: 'safety' as const,
  },
  {
    question: 'A MOVAGO funciona em qualquer cidade?',
    answer: 'Sim, a MOVAGO é um sistema inteligente de mobilidade que funciona em qualquer cidade com transporte público.',
    category: 'general' as const,
  },
  {
    question: 'Como funciona o botão de emergência?',
    answer: 'Em caso de emergência, pode usar o botão SOS que partilha a sua localização com os seus contactos de emergência.',
    category: 'safety' as const,
  },
  {
    question: 'Preciso de conta para usar a app?',
    answer: 'Sim, precisa de criar uma conta gratuita para aceder a todas as funcionalidades da MOVAGO.',
    category: 'general' as const,
  },
  {
    question: 'Posso salvar rotas favoritas?',
    answer: 'Sim! Pode salvar as suas rotas mais usadas para acesso rápido e fácil.',
    category: 'general' as const,
  },
  {
    question: 'A app funciona offline?',
    answer: 'Precisa de conexão com internet para ver as rotas e localização em tempo real, mas pode visualizar rotas salvas offline.',
    category: 'general' as const,
  },
];

// Formulários (Formspree) — endpoint https://formspree.io/f/meaepqrj
export const FORMSPREE_FORM_ID = 'meaepqrj';
