'use client';

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Play, Apple, PackageSearch } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { APP_STORES, RASTREIO_URL } from '@/lib/constants';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0F1E] pt-32 sm:pt-40 pb-12">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-banner.jpg"
          alt="MOVAGO - Sistema Inteligente de Mobilidade"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/10 via-transparent to-[#60A5FA]/5 pointer-events-none" />
      </div>
      
      {/* Subtle geometric patterns - no blur for performance */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#2563EB]/3 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#60A5FA]/3 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 lg:gap-12 items-center py-16 lg:py-32 relative z-10">
        {/* Text Content */}
        <div className="space-y-6 sm:space-y-8">
          <Badge variant="default" className="mb-4">🚀 Sistema Inteligente de Mobilidade</Badge>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight text-white">
            A forma mais{' '}
            <span className="gradient-text">inteligente</span>{' '}
            de se mover
          </h1>
          
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-400 max-w-xl leading-relaxed">
            Transporte seguro, rápido e acessível. Tecnologia de ponta 
            para passageiros e motoristas.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 relative z-10">
            <Button 
              variant="primary" 
              size="md" 
              href={APP_STORES.googlePlay}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto justify-center text-xs sm:text-sm relative z-10"
            >
              <Play size={16} className="sm:w-4" />
              Google Play
            </Button>
            {/* iOS ainda não existe: igual à secção de download mais abaixo,
                "Em breve" e sem ligação (o link antigo levava a uma página
                inexistente na App Store). */}
            <Button
              variant="outline"
              size="md"
              disabled
              aria-label="App Store - Em breve"
              className="w-full sm:w-auto justify-center text-xs sm:text-sm relative z-10"
            >
              <Apple size={16} className="sm:w-4" />
              App Store · Em breve
            </Button>
          </div>

          {/* Logística na primeira dobra: quem procura uma encomenda vai
              directo ao portal; agências e transportadoras à página delas. */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 relative z-10">
            <Button
              variant="secondary"
              size="md"
              href={RASTREIO_URL}
              className="w-full sm:w-auto justify-center text-xs sm:text-sm border border-slate-600"
            >
              <PackageSearch size={16} className="sm:w-4" />
              Rastrear encomenda
            </Button>
            <Link
              href="/logistica/transportadoras/"
              className="text-center sm:text-left text-sm font-semibold text-[#60A5FA] hover:text-white underline underline-offset-4"
            >
              Sou agência ou transportadora
            </Link>
          </div>

          {/* Áreas de negócio */}
          <div className="grid grid-cols-2 gap-4 pt-4 max-w-md">
            <Link href="/transporte" className="block rounded-xl border border-slate-700/60 bg-white/5 p-4 hover:bg-white/10 transition-colors">
              <div className="text-sm font-semibold text-white">Transporte</div>
              <div className="text-xs text-slate-400 mt-1">Chapas, táxi e moto-táxi</div>
            </Link>
            <Link href="/logistica" className="block rounded-xl border border-slate-700/60 bg-white/5 p-4 hover:bg-white/10 transition-colors">
              <div className="text-sm font-semibold text-white">Logística</div>
              <div className="text-xs text-slate-400 mt-1">Rastreio de encomendas</div>
            </Link>
          </div>
        </div>

        {/* App Mockup - Static, no animations */}
        <div className="relative flex justify-center">
          <div className="relative">
            {/* Phone mockup with image */}
            <div className="w-[280px] sm:w-[300px] h-[560px] sm:h-[600px] rounded-[3rem] border-4 border-slate-700 shadow-2xl relative overflow-hidden mx-auto">
              <Image
                src="/images/app-mockup.png"
                alt="MOVAGO App - Aplicação de transporte urbano"
                width={300}
                height={600}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            
            {/* Static notification cards - no animations - Hidden on very small screens */}
            <div className="hidden sm:block absolute -right-2 md:-right-4 lg:-right-8 top-12 md:top-16 lg:top-20 bg-[#111827] rounded-xl p-2 md:p-3 shadow-lg border border-slate-700/50 max-w-[160px] md:max-w-[200px]">
              <div className="flex items-center gap-1.5 md:gap-2">
                <div className="w-6 h-6 md:w-8 md:h-8 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-500 text-xs md:text-sm">✓</span>
                </div>
                <div className="text-xs md:text-sm min-w-0">
                  <div className="text-white font-medium truncate text-xs md:text-sm">Viagem confirmada</div>
                  <div className="text-slate-400 text-[10px] md:text-xs">A chegar em 2 min</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}