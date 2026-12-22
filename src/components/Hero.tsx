
'use client'

import Image from 'next/image'
import {
  MessageCircle,
  Phone,
  ArrowUpRight,
  Star,
  Clock,
  BadgeCheck,
  Zap,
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
      className="relative isolate overflow-hidden bg-[#061A36] text-white"
    >
      {/* FOTO COMO MARCA-D'ÁGUA EM TODO O HERO */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        <Image
          src="/images/hero-jean-lucas-eletricista.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover object-[75%_35%] opacity-[0.17] blur-[1px]"
        />
      </div>

      {/* CAMADAS AZUIS PARA DAR CONTRASTE AOS TEXTOS */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#061A36]/80" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#061A36] via-[#08244A]/95 to-[#061A36]/55" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#061A36]/30 via-transparent to-[#041329]/90" />

      {/* ILUMINAÇÃO DECORATIVA */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[450px] w-[450px] rounded-full bg-blue-500/20 blur-[140px]" />

      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-yellow-400/10 blur-[130px]" />

      {/* CONTEÚDO PRINCIPAL */}
      <div className="container relative mx-auto px-4 pb-16 pt-28 md:pb-24 md:pt-36 lg:pb-28 lg:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">

          {/* LADO ESQUERDO — TEXTOS E BOTÕES */}
          <div className="relative z-10 max-w-2xl">

            {/* IDENTIFICAÇÃO */}
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-yellow-400/30 bg-yellow-400/10 px-4 py-2.5">
              <Zap size={17} className="text-yellow-400" />

              <span className="text-xs font-bold uppercase tracking-[0.15em] text-yellow-300 sm:text-sm">
                Jean Lucas Eletricista
              </span>
            </div>

            {/* TÍTULO PRINCIPAL */}
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-yellow-400 sm:text-5xl lg:text-[58px]">
              Eletricista Residencial em São José dos Campos
            </h1>

            {/* DESCRIÇÃO */}
            <p className="mt-7 max-w-xl text-lg font-medium leading-8 text-white sm:text-xl">
              Precisa de um eletricista em São José dos Campos?
            </p>

            <p className="mt-2 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              Instalações, reparos e manutenção elétrica residencial.
            </p>

            {/* DESTAQUES */}
            <div className="mt-8 flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-[#09264A]/85 px-4 py-3">
                <Star size={18} className="fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-semibold text-white">
                  Nota 5 no Google
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/25 bg-[#09264A]/85 px-4 py-3">
                <Clock size={18} className="text-yellow-400" />
                <span className="text-sm font-semibold text-white">
                  Atendimento rápido
                </span>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-[#09264A]/85 px-4 py-3">
                <BadgeCheck size={18} className="text-yellow-400" />
                <span className="text-sm font-semibold text-white">
                  Orçamento grátis
                </span>
              </div>
            </div>

            {/* BOTÕES DE CONTATO */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              {/* WHATSAPP */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                aria-label="Solicitar orçamento grátis pelo WhatsApp"
                className="group inline-flex min-h-[62px] items-center justify-center gap-3 rounded-xl bg-green-600 px-7 py-4 font-bold text-white shadow-[0_12px_35px_rgba(22,163,74,0.30)] transition-all duration-300 hover:-translate-y-1 hover:bg-green-500 hover:shadow-[0_15px_40px_rgba(22,163,74,0.40)]"
              >
                <MessageCircle size={22} />

                <span>Solicitar orçamento grátis</span>

                <ArrowUpRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              {/* LIGAÇÃO */}
              <a
                href="tel:+5512982798846"
                onClick={handlePhoneClick}
                aria-label="Emergência? Ligar agora para Jean Lucas Eletricista"
                className="group inline-flex min-h-[62px] items-center justify-center gap-3 rounded-xl border border-red-400/50 bg-red-600 px-7 py-4 font-extrabold text-white shadow-[0_12px_35px_rgba(220,38,38,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-red-500 hover:shadow-[0_15px_40px_rgba(220,38,38,0.50)]"
              >
                <Phone
                  size={21}
                  className="transition-transform group-hover:rotate-12"
                />

                <span>Emergência? Ligar agora</span>
              </a>
            </div>

            {/* LOCALIZAÇÃO */}
            <div className="mt-8 flex items-center gap-2 text-sm text-slate-300">
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              Atendimento em toda São José dos Campos - SP
            </div>
          </div>

          {/* LADO DIREITO — SUA FOTO EM DESTAQUE */}
          <div className="relative z-10 mx-auto w-full max-w-[570px]">

            {/* BRILHO AZUL AO REDOR DA FOTO */}
            <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-blue-400/30 via-yellow-400/10 to-transparent blur-2xl" />

            {/* MOLDURA */}
            <div className="relative overflow-hidden rounded-[28px] border border-blue-200/20 bg-[#09264A]/60 p-2 shadow-[0_25px_80px_rgba(0,0,0,0.45)]">

              <div className="relative h-[390px] overflow-hidden rounded-[21px] sm:h-[500px] lg:h-[590px]">

                <Image
                  src="/images/hero-jean-lucas-eletricista.webp"
                  alt="Jean Lucas realizando serviço elétrico em um quadro de distribuição"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="scale-[1.22] object-cover object-[78%_32%]"
                />

                {/* ACABAMENTO SUAVE NAS BORDAS */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08244A]/20 via-transparent to-transparent" />

                <div className="pointer-events-none absolute inset-0 rounded-[21px] ring-1 ring-inset ring-white/10" />
              </div>
            </div>

            {/* DETALHE DECORATIVO — FORA DA FOTO */}
            <div className="absolute -right-3 -top-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-yellow-400/30 bg-[#09264A] shadow-xl sm:-right-5 sm:-top-5">
              <Zap size={27} className="text-yellow-400" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
