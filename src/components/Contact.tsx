
'use client'

import {
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ArrowUpRight,
  Zap,
} from 'lucide-react'
import { type MouseEvent } from 'react'
import WhatsAppButton from './WhatsAppButton'
import {
  trackPhoneClick,
  trackWhatsAppClick,
} from '../lib/googleAds'

const Contact = () => {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5512982798846'

  const whatsappMessage = encodeURIComponent(
    'Olá, Jean! Gostaria de solicitar um orçamento para serviços elétricos residenciais em São José dos Campos.'
  )

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  const handlePhoneClick = (
    event: MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault()
    trackPhoneClick(event.currentTarget.href)
  }

  const contactCards = [
    {
      title: 'WhatsApp',
      description:
        'Envie uma mensagem, explique o que precisa e solicite seu orçamento diretamente pelo WhatsApp.',
      label: 'Solicitar orçamento pelo WhatsApp',
      icon: MessageCircle,
      href: whatsappLink,
      external: true,
      primary: true,
      ariaLabel: 'Solicitar orçamento pelo WhatsApp',
      onClick: () => trackWhatsAppClick(),
    },
    {
      title: 'Ligação telefônica',
      description:
        'Ligue para conversar sobre instalações, manutenção ou reparos elétricos na sua residência.',
      label: '(12) 98279-8846',
      icon: Phone,
      href: 'tel:+5512982798846',
      external: false,
      primary: false,
      ariaLabel: 'Ligar para Jean Lucas Eletricista',
      onClick: handlePhoneClick,
    },
    {
      title: 'E-mail',
      description:
        'Prefere entrar em contato por e-mail? Envie sua solicitação.',
      label: 'jeanlucas.solutions@gmail.com',
      icon: Mail,
      href: 'mailto:jeanlucas.solutions@gmail.com',
      external: false,
      primary: false,
      ariaLabel: undefined,
      onClick: undefined,
    },
    {
      title: 'Instagram',
      description:
        'Conheça os serviços realizados e acompanhe nossos conteúdos sobre elétrica residencial.',
      label: '@jeanlucas_eletricista',
      icon: Instagram,
      href: 'https://www.instagram.com/jeanlucas_eletricista/',
      external: true,
      primary: false,
      ariaLabel:
        'Visitar Instagram da Jean Lucas Eletricista (abre em nova aba)',
      onClick: undefined,
    },
  ]

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-[#071426] py-10 md:py-14"
    >
      {/* Elementos decorativos de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-72 w-72 rounded-full bg-[#FACC15]/[0.05] blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-72 w-72 rounded-full bg-blue-500/[0.08] blur-[100px]"
      />

      <div className="container relative z-10 mx-auto px-4">
        <div className="mx-auto max-w-5xl">

          {/* Cabeçalho */}
          <div className="mb-8 text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#FACC15]/20 bg-[#FACC15]/[0.07] px-3 py-1.5 text-xs font-semibold tracking-wide text-[#FACC15]">
              <MessageCircle size={15} aria-hidden="true" />
              ENTRE EM CONTATO
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FACC15]" />
            </span>

            <h2 className="mx-auto mb-3 max-w-3xl text-2xl font-bold leading-tight text-white md:text-3xl">
              Solicite seu Orçamento com um{' '}
              <span className="text-[#FACC15]">
                Eletricista em São José dos Campos
              </span>
            </h2>

            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#CBD5E1] md:text-base">
              Precisa de instalação, manutenção ou reparo elétrico
              residencial? Entre em contato com Jean Lucas Eletricista
              e solicite seu orçamento.
            </p>
          </div>

          {/* Cards de contato */}
          <div className="grid gap-3 sm:grid-cols-2">

            {contactCards.map((item) => {
              const Icon = item.icon

              return (
                <a
                  key={item.title}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={
                    item.external
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  onClick={item.onClick as any}
                  aria-label={item.ariaLabel}
                  className={`group relative flex min-w-0 items-start gap-3 overflow-hidden rounded-xl border p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(250,204,21,0.09)] ${
                    item.primary
                      ? 'border-[#FACC15]/50 bg-[#102A46] hover:border-[#FACC15]'
                      : 'border-[#1E3A5F] bg-[#102A46]/80 hover:border-[#FACC15]/50'
                  }`}
                >
                  {/* Brilho no hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#FACC15]/[0.07] blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Ícone */}
                  <div
                    className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-all duration-300 group-hover:scale-110 ${
                      item.primary
                        ? 'border-[#FACC15]/30 bg-[#FACC15]/10 text-[#FACC15] group-hover:bg-[#FACC15] group-hover:text-[#071426]'
                        : 'border-[#1E3A5F] bg-[#071426] text-[#FACC15] group-hover:border-[#FACC15]/50 group-hover:bg-[#FACC15]/10'
                    }`}
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>

                  {/* Conteúdo */}
                  <div className="relative min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-white transition-colors group-hover:text-[#FACC15]">
                        {item.title}
                      </h3>

                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="shrink-0 text-[#64748B] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FACC15]"
                      />
                    </div>

                    <p className="mb-2 text-xs leading-relaxed text-[#CBD5E1]">
                      {item.description}
                    </p>

                    <span
                      className={`block break-words text-xs font-semibold ${
                        item.primary
                          ? 'text-[#FACC15]'
                          : 'text-[#93C5FD] transition-colors group-hover:text-[#FACC15]'
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>

                  {/* Linha de destaque */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FACC15] transition-all duration-500 group-hover:w-full"
                  />
                </a>
              )
            })}

          </div>

          {/* Localização */}
          <div className="group relative mt-4 overflow-hidden rounded-xl border border-[#1E3A5F] bg-[#102A46]/80 p-4 transition-all duration-300 hover:border-[#FACC15]/40">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-24 w-24 rounded-full bg-[#FACC15]/[0.06] blur-2xl transition-all duration-500 group-hover:bg-[#FACC15]/10"
            />

            <div className="relative flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FACC15]/20 bg-[#FACC15]/10 text-[#FACC15] transition-transform duration-300 group-hover:scale-110">
                <MapPin size={21} aria-hidden="true" />
              </div>

              <div>
                <h3 className="mb-1 text-sm font-bold text-white">
                  Eletricista Residencial em São José dos Campos - SP
                </h3>

                <p className="text-xs leading-relaxed text-[#CBD5E1]">
                  Atendimento para instalações, manutenção e reparos
                  elétricos residenciais em toda a cidade.
                </p>
              </div>

              <Zap
                size={18}
                aria-hidden="true"
                className="ml-auto hidden shrink-0 text-[#FACC15]/60 transition-all duration-300 group-hover:scale-125 group-hover:text-[#FACC15] sm:block"
              />
            </div>
          </div>

          {/* CTA final */}
          <div className="mt-6 text-center">
            <WhatsAppButton
              variant="cta"
              text="Falar com Jean Lucas pelo WhatsApp"
            />

            <p className="mt-2 text-[11px] text-[#94A3B8]">
              Atendimento residencial em São José dos Campos
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact
