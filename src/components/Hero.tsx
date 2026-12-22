
'use client'

import Image from 'next/image'
import {
  MessageCircle,
  ShieldCheck,
  Zap,
  MapPin,
  Phone,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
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
      className="relative isolate overflow-hidden bg-[#070D18] text-white"
    >
      {/* Fundo premium */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="absolute -left-40 bottom-0 h-[450px] w-[450px] rounded-full bg-electric-500/10 blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '55px 55px',
          }}
        />
      </div>

      <div className="container relative mx-auto px-4 pb-16 pt-28 md:pb-24 md:pt-36 lg:pb-28 lg:pt-40">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

          {/* APRESENTAÇÃO */}
          <div className="relative z-10 max-w-2xl">

            {/* Identificação */}
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-electric-500" />
              </span>

              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200 sm:text-sm">
                Eletricista residencial em São José dos Campos
              </span>
            </div>

            {/* Título principal */}
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[58px]">
              Instalações, reparos e{' '}
              <span className="bg-gradient-to-r from-electric-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
                manutenção elétrica residencial
              </span>
            </h1>

            {/* Descrição */}
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              Precisa de um eletricista em São José dos Campos?
              Conte com atendimento profissional para instalações,
              reparos e manutenção elétrica em casas e apartamentos.
            </p>

            {/* Benefícios */}
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              <div className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 size={17} className="text-electric-500" />
                Orçamento antes do serviço
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-300">
                <CheckCircle2 size={17} className="text-electric-500" />
                Contato direto com Jean
              </div>
            </div>

            {/* Botões */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                aria-label="Solicitar orçamento pelo WhatsApp"
                className="group inline-flex min-h-[58px] items-center justify-center gap-3 rounded-xl bg-green-600 px-7 py-4 font-bold text-white shadow-[0_12px_35px_rgba(22,163,74,0.20)] transition-all duration-300 hover:-translate-y-1 hover:bg-green-500"
              >
                <MessageCircle size={21} />

                Solicitar orçamento

                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="tel:+5512982798846"
                onClick={handlePhoneClick}
                aria-label="Ligar para Jean Lucas Eletricista"
                className="inline-flex min-h-[58px] items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-500/10"
              >
                <Phone size={20} className="text-electric-500" />
                Ligar agora
              </a>
            </div>

            {/* Confiança */}
            <div className="mt-11 grid gap-5 border-t border-white/10 pt-8 sm:grid-cols-2">

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10">
                  <ShieldCheck
                    size={24}
                    className="text-electric-500"
                  />
                </div>

                <div>
                  <p className="font-semibold text-white">
                    Atendimento profissional
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Cuidado em cada serviço
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10">
                  <Zap size={24} className="text-electric-500" />
                </div>

                <div>
                  <p className="font-semibold text-white">
                    Soluções residenciais
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Instalação e manutenção
                  </p>
                </div>
              </div>
            </div>

            {/* Localização */}
            <div className="mt-8 flex items-center gap-2 text-sm text-slate-400">
              <MapPin size={18} className="shrink-0 text-electric-500" />
              Atendimento em toda São José dos Campos - SP
            </div>
          </div>

          {/* IMAGEM PRINCIPAL */}
          <div className="relative z-10 mx-auto w-full max-w-[560px]">

            {/* Iluminação externa */}
            <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-blue-500/20 via-electric-500/10 to-transparent blur-2xl" />

            {/* Moldura */}
            <div className="relative rounded-[28px] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-2 shadow-2xl">

              <div className="relative h-[430px] overflow-hidden rounded-[21px] sm:h-[520px] lg:h-[590px]">

                <Image
                  src="/images/hero-jean-lucas-eletricista.webp"
                  alt="Eletricista residencial realizando serviço de manutenção elétrica"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  style={{
                    objectPosition: '78% center',
                  }}
                />

                {/* Tratamento da imagem */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D18]/90 via-[#070D18]/10 to-transparent" />

                <div className="absolute inset-0 bg-gradient-to-r from-[#070D18]/20 to-transparent" />

                {/* Identificação sobre a imagem */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">

                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-[2px] w-8 bg-electric-500" />
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                      Jean Lucas Eletricista
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold text-white sm:text-3xl">
                    Cuidado e atenção em cada detalhe.
                  </h2>

                  <p className="mt-2 text-sm text-slate-300">
                    Soluções elétricas para sua casa.
                  </p>
                </div>
              </div>
            </div>

            {/* Selo de segurança */}
            <div className="absolute -bottom-6 -left-3 flex max-w-[260px] items-center gap-3 rounded-2xl border border-white/10 bg-[#101C30]/95 p-4 shadow-2xl backdrop-blur-xl sm:-left-8 sm:p-5">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-electric-500 text-[#07101E]">
                <ShieldCheck size={25} />
              </div>

              <div>
                <p className="text-sm font-bold text-white">
                  Segurança em primeiro lugar
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Atendimento residencial
                </p>
              </div>
            </div>

            {/* Detalhe decorativo */}
            <div className="absolute -right-3 -top-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-[#101C30] shadow-xl sm:-right-5 sm:-top-5">
              <Zap size={27} className="text-electric-500" />
            </div>
          </div>
        </div>
      </div>

      {/* FAIXA INFERIOR */}
      <div className="relative border-t border-white/[0.08] bg-[#050A13]/80">
        <div className="container mx-auto grid grid-cols-1 gap-5 px-4 py-6 sm:grid-cols-3">

          <div className="flex items-center justify-center gap-3">
            <ShieldCheck size={21} className="text-electric-500" />
            <span className="text-sm font-medium text-slate-300">
              Atendimento profissional
            </span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <Zap size={21} className="text-electric-500" />
            <span className="text-sm font-medium text-slate-300">
              Instalações e reparos elétricos
            </span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <MapPin size={21} className="text-electric-500" />
            <span className="text-sm font-medium text-slate-300">
              São José dos Campos - SP
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
