
'use client'

import Image from 'next/image'
import {
  MessageCircle,
  Phone,
  ArrowUpRight,
  Star,
  Clock3,
  BadgeCheck,
  Zap,
  MapPin,
} from 'lucide-react'
import { type MouseEvent } from 'react'
import {
  trackWhatsAppClick,
  trackPhoneClick,
} from '../lib/googleAds'

const Hero = () => {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5512982798846'

  const whatsappMessage = encodeURIComponent(
    'Olá, Jean! Gostaria de solicitar um orçamento para serviços elétricos residenciais em São José dos Campos.'
  )

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  const handleWhatsAppClick = () => {
    trackWhatsAppClick()
  }

  const handlePhoneClick = (
    event: MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault()
    trackPhoneClick(event.currentTarget.href)
  }

  return (
    <section
      id="inicio"
      className="relative isolate min-h-[720px] overflow-hidden bg-[#06111F] text-white lg:min-h-[790px]"
    >
      {/* FOTOGRAFIA REAL EM TODA A CAPA */}
      <div className="absolute inset-0 -z-30">
        <Image
          src="/images/hero-jean-lucas-eletricista.webp"
          alt="Jean Lucas realizando um serviço elétrico residencial"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[76%_center] sm:object-[78%_center]"
        />
      </div>

      {/* TRATAMENTO CINEMATOGRÁFICO */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        {/* Protege a leitura dos textos à esquerda */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06111F]/95 via-[#06111F]/75 via-55% to-[#06111F]/15" />

        {/* Escurecimento sutil nas bordas */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#06111F]/85 via-transparent to-[#06111F]/35" />

        {/* Profundidade no lado direito sem apagar a fotografia */}
        <div className="absolute inset-0 bg-gradient-to-l from-[#06111F]/10 via-transparent to-transparent" />

        {/* Luz azul cinematográfica */}
        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-500/15 blur-[130px]" />

        <div className="absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-cyan-400/[0.07] blur-[130px]" />

        {/* Textura técnica muito discreta */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '70px 70px',
            maskImage:
              'linear-gradient(to right, black, transparent 75%)',
          }}
        />
      </div>

      {/* CONTEÚDO */}
      <div className="container relative mx-auto flex min-h-[720px] items-center px-4 pb-20 pt-32 md:pb-24 md:pt-36 lg:min-h-[790px] lg:pt-32">
        <div className="relative z-10 w-full max-w-[690px]">

          {/* IDENTIFICAÇÃO */}
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-300/25 bg-[#071A2C]/70 px-4 py-2.5 shadow-[0_8px_30px_rgba(0,0,0,0.20)] backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
            </span>

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-200 sm:text-sm">
              Jean Lucas Eletricista
            </span>
          </div>

          {/* TÍTULO */}
          <h1 className="max-w-[680px] text-[38px] font-black leading-[1.08] tracking-[-0.045em] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[64px]">
            Eletricista Residencial
            <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-300 to-white bg-clip-text text-transparent drop-shadow-none">
              em São José dos Campos
            </span>
          </h1>

          {/* LINHA DE DESTAQUE */}
          <div className="mt-6 flex items-center gap-3">
            <span className="h-[3px] w-12 rounded-full bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.8)]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">
              Soluções elétricas residenciais
            </span>
          </div>

          {/* DESCRIÇÃO */}
          <div className="mt-6 max-w-xl rounded-xl border border-white/[0.08] bg-[#06111F]/35 py-2 pr-3 backdrop-blur-[3px]">
            <p className="text-lg font-semibold leading-8 text-white sm:text-xl">
              Precisa de um eletricista em São José dos Campos?
            </p>

            <p className="mt-2 text-base leading-7 text-slate-200 sm:text-lg">
              Instalações, reparos e manutenção elétrica residencial.
            </p>
          </div>

          {/* INDICADORES */}
          <div className="mt-8 flex flex-wrap gap-3">
            <div className="flex items-center gap-2.5 rounded-lg border border-yellow-300/20 bg-[#071827]/75 px-4 py-3 shadow-lg backdrop-blur-md">
              <Star
                size={19}
                className="fill-yellow-400 text-yellow-400"
              />
              <span className="text-sm font-semibold text-white">
                Nota 5 no Google
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-lg border border-cyan-300/20 bg-[#071827]/75 px-4 py-3 shadow-lg backdrop-blur-md">
              <Clock3 size={19} className="text-cyan-300" />
              <span className="text-sm font-semibold text-white">
                Atendimento rápido
              </span>
            </div>

            <div className="flex items-center gap-2.5 rounded-lg border border-blue-300/20 bg-[#071827]/75 px-4 py-3 shadow-lg backdrop-blur-md">
              <BadgeCheck size={19} className="text-cyan-300" />
              <span className="text-sm font-semibold text-white">
                Orçamento grátis
              </span>
            </div>
          </div>

          {/* BOTÕES */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            {/* WHATSAPP */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              aria-label="Solicitar orçamento grátis pelo WhatsApp"
              className="group relative inline-flex min-h-[62px] items-center justify-center gap-3 overflow-hidden rounded-xl border border-green-300/30 bg-gradient-to-b from-green-500 to-green-700 px-7 py-4 font-bold text-white shadow-[0_12px_35px_rgba(22,163,74,0.28)] transition-all duration-300 hover:-translate-y-1 hover:from-green-400 hover:to-green-600 hover:shadow-[0_16px_42px_rgba(22,163,74,0.40)]"
            >
              <MessageCircle size={22} />

              <span>Solicitar orçamento grátis</span>

              <ArrowUpRight
                size={19}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            {/* TELEFONE */}
            <a
              href="tel:+5512982798846"
              onClick={handlePhoneClick}
              aria-label="Emergência? Ligar agora para Jean Lucas Eletricista"
              className="group inline-flex min-h-[62px] items-center justify-center gap-3 rounded-xl border border-red-400/50 bg-gradient-to-b from-red-500 to-red-700 px-7 py-4 font-extrabold text-white shadow-[0_12px_35px_rgba(220,38,38,0.30)] transition-all duration-300 hover:-translate-y-1 hover:from-red-400 hover:to-red-600 hover:shadow-[0_16px_42px_rgba(220,38,38,0.45)]"
            >
              <Phone
                size={21}
                className="transition-transform group-hover:rotate-12"
              />

              <span>Emergência? Ligar agora</span>
            </a>
          </div>

          {/* LOCALIZAÇÃO */}
          <div className="mt-8 flex items-center gap-2.5 text-sm text-slate-200">
            <MapPin size={18} className="text-cyan-300" />
            <span>Atendimento em toda São José dos Campos - SP</span>
          </div>
        </div>
      </div>

      {/* ACABAMENTO INFERIOR */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
    </section>
  )
}

export default Hero
