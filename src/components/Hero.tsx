
'use client'

import Image from 'next/image'
import {
  MessageCircle,
  Phone,
  ArrowUpRight,
  Star,
  Clock3,
  BadgeCheck,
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
      className="relative isolate mx-auto min-h-[680px] max-w-[1600px] overflow-hidden rounded-none bg-[#06111F] text-white sm:rounded-2xl lg:min-h-[760px] lg:rounded-3xl"
    >
      {/* FOTOGRAFIA REAL */}
      <div className="absolute inset-0 -z-30">
        <Image
          src="/images/hero-jean-lucas-eletricista.webp"
          alt="Jean Lucas realizando um serviço elétrico residencial"
          fill
          priority
          sizes="(max-width: 1600px) 100vw, 1600px"
          className="object-cover object-[70%_35%] brightness-[1.10] contrast-[1.04] saturate-[1.05] lg:object-contain lg:object-right"
        />
      </div>

      {/* TRATAMENTO CINEMATOGRÁFICO */}
      <div className="pointer-events-none absolute inset-0 -z-20">

        {/* ESCURECIMENTO CONCENTRADO NO LADO DO TEXTO */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#06111F]/95 via-[#06111F]/80 via-55% to-[#06111F]/10 lg:from-[#06111F]/95 lg:via-[#06111F]/75 lg:via-50% lg:to-transparent" />

        {/* PROTEÇÃO SUPERIOR */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#06111F]/20 via-transparent to-[#06111F]/35" />

        {/* LUZ AZUL NO LADO ESQUERDO */}
        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-500/15 blur-[130px]" />

        {/* ILUMINAÇÃO SUTIL NO LADO DIREITO */}
        <div className="absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-cyan-400/[0.07] blur-[130px]" />

        {/* TEXTURA TECNOLÓGICA */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '70px 70px',
            maskImage:
              'linear-gradient(to right, black, transparent 75%)',
          }}
        />
      </div>

      {/* CONTEÚDO COM MARGENS PRESERVADAS */}
      <div className="relative mx-auto flex min-h-[680px] w-full max-w-[1320px] items-center px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:min-h-[760px] lg:px-12 lg:pt-28 xl:px-16">
        <div className="relative z-10 w-full max-w-[650px]">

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
          <h1 className="max-w-[650px] text-[36px] font-black leading-[1.08] tracking-[-0.045em] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-[60px]">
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
