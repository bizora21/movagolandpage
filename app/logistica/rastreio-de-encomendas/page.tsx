import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL, RASTREIO_URL, WHATSAPP_CHANNEL_URL } from '@/lib/constants';
import { TRACKING_FAQ } from '@/lib/logistica';
import { LogisticsServiceSchema } from '@/components/seo/JsonLd';
import {
  Breadcrumbs,
  SectionHeading,
  StepList,
  CardGrid,
  FaqSection,
  CtaBanner,
  RelatedLinks,
} from '@/components/logistica/blocks';

const PATH = '/logistica/rastreio-de-encomendas/';

export const metadata: Metadata = {
  title: 'Rastrear Encomenda em Moçambique – Grátis',
  description:
    'Escreva o código do talão e veja em segundos onde está a sua encomenda em Moçambique: recebida, em trânsito, pode levantar ou entregue. Grátis, sem criar conta.',
  alternates: { canonical: `${SITE_URL}${PATH}` },
  openGraph: {
    title: 'Rastreio de Encomendas em Moçambique | MOVAGO',
    description: 'Escreva o código do talão e acompanhe o estado e o percurso da sua encomenda, sem criar conta.',
    url: `${SITE_URL}${PATH}`,
    type: 'website',
    locale: 'pt_MZ',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'Rastreio de encomendas MOVAGO' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rastreio de Encomendas em Moçambique | MOVAGO',
    description: 'Escreva o código do talão e acompanhe o estado e o percurso da sua encomenda, sem criar conta.',
    images: ['/images/og-image.png'],
  },
};

const TRACK_STEPS = [
  {
    title: 'Guarde o código do talão',
    description:
      'No momento da receção da encomenda, o remetente recebe um talão com o código de rastreio. Se for o destinatário, peça-o ao remetente.',
  },
  {
    title: 'Abra o portal de rastreio',
    description:
      'Aceda ao portal de rastreio da MOVAGO a partir do telemóvel ou do computador. Não é preciso criar conta nem instalar nada.',
  },
  {
    title: 'Escreva o código e consulte',
    description:
      'Veja o estado atual da encomenda e por onde já passou, a qualquer momento.',
  },
] as const;

const STATES = [
  {
    title: 'Recebida na estação',
    description: 'A encomenda foi registada e o código de rastreio foi entregue ao remetente.',
  },
  {
    title: 'Em trânsito',
    description: 'A encomenda saiu da estação e segue viagem, às vezes com paragens pelo caminho.',
  },
  {
    title: 'Pode levantar',
    description: 'A encomenda chegou à estação de destino e já pode ser levantada pelo destinatário.',
  },
  {
    title: 'Entregue',
    description: 'A encomenda foi levantada, com prova de entrega registada. O processo fica concluído.',
  },
] as const;

export default function RastreioPage() {
  return (
    <>
      <LogisticsServiceSchema
        path={PATH}
        name="Rastreio de Encomendas MOVAGO"
        description="Página pública de rastreio onde remetente e destinatário acompanham o estado e o percurso de uma encomenda com o código do talão, sem criar conta."
      />

      <div className="bg-[#0A0F1E] pt-28 sm:pt-32">
        <section className="pb-16 lg:pb-24">
          <div className="container mx-auto px-4">
            <Breadcrumbs
              items={[
                { name: 'Início', path: '/' },
                { name: 'Logística', path: '/logistica' },
                { name: 'Rastreio de encomendas', path: PATH },
              ]}
            />
            <div className="max-w-4xl mx-auto text-center mt-10">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-white mb-6">
                Rastreio de encomendas em{' '}
                <span className="gradient-text">Moçambique</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-400 leading-relaxed mb-10">
                Escreva o código do talão e saiba onde está a sua encomenda. Sem criar conta, a qualquer hora.
              </p>
              {/* Formulário GET normal: funciona sem JavaScript. O browser codifica
                  o valor e abre rastreio.movagomz.com/?codigo=..., que o portal lê,
                  limpa e consulta logo. */}
              <form
                action={`${RASTREIO_URL}/`}
                method="get"
                className="flex flex-col gap-3 max-w-md mx-auto text-left"
              >
                <label htmlFor="codigo" className="text-sm font-semibold text-slate-200">
                  Código de rastreio
                </label>
                <input
                  id="codigo"
                  name="codigo"
                  type="text"
                  required
                  maxLength={40}
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  placeholder="TR-2026-10-00001"
                  className="w-full rounded-xl border border-slate-600 bg-white/5 px-4 py-4 text-lg text-white placeholder:text-slate-500 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 min-h-[48px]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-xl bg-[#2563EB] px-8 py-4 text-lg font-semibold text-white hover:bg-[#1D4ED8] transition-colors min-h-[48px]"
                >
                  Rastrear a minha encomenda
                </button>
                <p className="text-sm text-slate-400 text-center">
                  O código está no talão. Abre o portal oficial de rastreio da MOVAGO.
                </p>
              </form>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
                <a
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp-channel"
                  data-location="rastreio-topo"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#25D366]/60 px-5 py-3 text-sm font-semibold text-[#25D366] hover:bg-[#25D366]/10 transition-colors min-h-[44px]"
                >
                  Seguir o canal no WhatsApp
                </a>
                <Link
                  href="/logistica/transportadoras/"
                  className="text-sm font-semibold text-[#60A5FA] hover:text-white underline underline-offset-4"
                >
                  Sou agência ou transportadora
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-[rgb(var(--color-secondary))]/40" aria-labelledby="como-rastrear">
          <div className="container mx-auto px-4">
            <SectionHeading
              id="como-rastrear"
              eyebrow="Como rastrear"
              title="Como acompanhar a sua encomenda em 3 passos"
            />
            <StepList steps={TRACK_STEPS} />
          </div>
        </section>

        <section className="py-16 lg:py-24" aria-labelledby="estados">
          <div className="container mx-auto px-4">
            <SectionHeading
              id="estados"
              eyebrow="Estados"
              title="O que significa cada estado da encomenda"
              subtitle="A página de rastreio mostra o estado atual e o percurso já feito."
            />
            <CardGrid items={STATES} columns={2} />
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-[rgb(var(--color-secondary))]/40" aria-labelledby="privacidade">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 id="privacidade" className="text-3xl lg:text-4xl font-bold text-white mb-4">
                A sua privacidade em primeiro lugar
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                A página pública mostra apenas o essencial: o estado, o percurso, o remetente, o destinatário com o
                nome parcialmente escondido e, quando existe, a foto da encomenda na receção. Nunca são mostrados
                telefones, valores, peso nem a foto da entrega. Remetente e destinatário podem ainda receber avisos
                por WhatsApp ou SMS da estação, ao longo do percurso.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24" aria-label="Perguntas frequentes sobre rastreio">
          <div className="container mx-auto px-4">
            <FaqSection items={TRACKING_FAQ} title="Perguntas frequentes sobre rastreio" />
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-[rgb(var(--color-secondary))]/40">
          <div className="container mx-auto px-4">
            <CtaBanner
              title="Tem uma empresa que entrega encomendas?"
              description="Ofereça aos seus clientes um código de rastreio e uma prova de entrega. Peça uma demonstração do sistema."
              primary={{
                label: 'Pedir demonstração',
                href: '/logistica/#pedir-demonstracao',
                hint: 'Leva-o ao formulário na página de logística. Leva menos de 1 minuto a preencher.',
              }}
              secondary={{
                label: 'Conhecer o sistema',
                href: '/logistica/',
                hint: 'Veja as funcionalidades e como funciona para empresas.',
              }}
            />
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <RelatedLinks
              links={[
                {
                  name: 'Logística de encomendas',
                  href: '/logistica',
                  description: 'O sistema por trás do rastreio: funcionalidades e como funciona.',
                },
                {
                  name: 'Software para transportadoras',
                  href: '/logistica/transportadoras',
                  description: 'Para empresas de transporte e logística que querem rastrear carga.',
                },
                {
                  name: 'Contacto',
                  href: '/contacto',
                  description: 'Precisa de ajuda? Fale com a equipa MOVAGO.',
                },
              ]}
            />
          </div>
        </section>
      </div>
    </>
  );
}
