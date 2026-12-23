
'use client'

import Image from 'next/image'
import {
  MessageCircle,
  Mail,
  Instagram,
  MapPin,
  Zap,
  ArrowUpRight,
} from 'lucide-react'
import { trackWhatsAppClick } from '../lib/googleAds'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5512982798846'

  const whatsappMessage = encodeURIComponent(
    'Olá, Jean! Gostaria de solicitar um orçamento para serviços elétricos residenciais em São José dos Campos.'
  )

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  const instagramUrl =
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    'https://www.instagram.com/jeanlucas_eletricista/'

  const googleBusinessUrl =
    process.env.NEXT_PUBLIC_GOOGLE_BUSINESS ||
    'https://share.google/slNMDMZYIq0BFv93d'

  const navItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Atendimento', href: '#atendimento' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contato', href: '#contato' },
  ]

  const linkStyle =
    'group flex w-fit items-center gap-2 text-xs text-[#94A3B8] transition-all duration-300 hover:translate-x-1 hover:text-[#FACC15]'

  return (
    <footer className="relative overflow-hidden border-t border-[#1E3A5F] bg-[#071426] text-[#CBD5E1]">

      {/* Efeitos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-48 w-48 rounded-full bg-[#FACC15]/[0.05] blur-[90px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-40 w-40 rounded-full bg-blue-500/[0.06] blur-[80px]"
      />

      <div className="container relative z-10 mx-auto px-4 py-7 md:py-9">

        {/* Conteúdo principal */}
        <div className="mb-6 grid grid-cols-2 gap-x-5 gap-y-7 md:grid-cols-4 md:gap-6">

          {/* Marca */}
          <div className="col-span-2 md:col-span-1">
            <a
              href="#inicio"
              aria-label="Voltar ao início - Jean Lucas Eletricista"
              className="group mb-3 flex w-fit items-center gap-2.5"
            >
              <div className="relative h-10 w-10 shrink-0 transition-transform duration-300 group-hover:scale-110">
                <Image
                  src="/images/logo-jean-lucas-eletricista.webp"
                  alt="Jean Lucas Eletricista residencial em São José dos Campos"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>

              <div>
                <span className="block text-sm font-bold leading-tight text-white transition-colors group-hover:text-[#FACC15]">
                  Jean Lucas
                </span>

                <span className="block text-[10px] font-semibold tracking-[0.16em] text-[#FACC15]">
                  ELETRICISTA
                </span>
              </div>
            </a>

            <p className="max-w-xs text-xs leading-relaxed text-[#94A3B8]">
              Serviços de instalação, manutenção e reparos elétricos
              residenciais em São José dos Campos - SP.
            </p>

            <div className="mt-3 flex items-center gap-2 text-[10px] font-medium text-[#FACC15]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FACC15] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FACC15]" />
              </span>
              Atendimento residencial
            </div>
          </div>

          {/* Navegação */}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-4 w-[2px] rounded-full bg-[#FACC15]" />
              Navegação
            </h3>

            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={linkStyle}>
                    <span>{item.label}</span>
                    <ArrowUpRight
                      size={12}
                      aria-hidden="true"
                      className="opacity-0 transition-all duration-300 group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-4 w-[2px] rounded-full bg-[#FACC15]" />
              Entre em contato
            </h3>

            <ul className="space-y-3">
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={trackWhatsAppClick}
                  className={linkStyle}
                  aria-label="Entrar em contato pelo WhatsApp"
                >
                  <MessageCircle
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-[#FACC15] transition-transform duration-300 group-hover:scale-110"
                  />
                  WhatsApp
                  <ArrowUpRight
                    size={11}
                    aria-hidden="true"
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>

              <li>
                <a
                  href="mailto:jeanlucas.solutions@gmail.com"
                  className={linkStyle}
                >
                  <Mail
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-[#FACC15] transition-transform duration-300 group-hover:scale-110"
                  />
                  E-mail
                </a>
              </li>

              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkStyle}
                >
                  <Instagram
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-[#FACC15] transition-transform duration-300 group-hover:scale-110"
                  />
                  Instagram
                </a>
              </li>

              <li>
                <a
                  href={googleBusinessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkStyle}
                >
                  <MapPin
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 text-[#FACC15] transition-transform duration-300 group-hover:scale-110"
                  />
                  Google Maps
                </a>
              </li>
            </ul>
          </div>

          {/* Localização */}
          <div>
            <h3 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white">
              <span className="h-4 w-[2px] rounded-full bg-[#FACC15]" />
              Atendimento
            </h3>

            <div className="flex items-start gap-2">
              <MapPin
                size={16}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[#FACC15]"
              />

              <div>
                <p className="text-xs leading-relaxed text-[#CBD5E1]">
                  São José dos Campos - SP, Brasil.
                </p>

                <p className="mt-2 text-xs font-semibold text-[#FACC15]">
                  Toda São José dos Campos - SP
                </p>
              </div>
            </div>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-[#1E3A5F] bg-[#102A46] px-2.5 py-1.5 text-[10px] text-[#CBD5E1] transition-all duration-300 hover:border-[#FACC15]/50">
              <Zap
                size={12}
                aria-hidden="true"
                className="text-[#FACC15]"
              />
              Elétrica residencial
            </div>
          </div>

        </div>

        {/* Divisor */}
        <div className="relative mb-4 h-px bg-[#1E3A5F]">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-px w-20 bg-gradient-to-r from-[#FACC15] to-transparent"
          />
        </div>

        {/* Rodapé inferior */}
        <div className="flex flex-col items-center justify-between gap-2 text-center md:flex-row md:text-left">

          <p className="text-[10px] leading-relaxed text-[#64748B]">
            © {currentYear} Jean Lucas Eletricista.
            Todos os direitos reservados.
          </p>

          <p className="flex items-center gap-1.5 text-[10px] text-[#64748B]">
            Desenvolvido com
            <span
              aria-label="carinho"
              className="inline-block animate-pulse text-[#FACC15]"
            >
              ♡
            </span>
            para profissionais que se importam.
          </p>

        </div>
      </div>
    </footer>
  )
}

export default Footer
