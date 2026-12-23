
'use client'

import Image from 'next/image'
import { Menu, X, Phone, MessageCircle } from 'lucide-react'
import { useState, type MouseEvent } from 'react'
import {
  trackPhoneClick,
  trackWhatsAppClick,
} from '../lib/googleAds'

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: 'Início', href: '#inicio' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contato', href: '#contato' },
  ]

  const whatsappMessage = encodeURIComponent(
    'Olá, Jean! Gostaria de solicitar um orçamento para serviços elétricos residenciais em São José dos Campos.'
  )

  const whatsappLink = `https://wa.me/5512982798846?text=${whatsappMessage}`

  const closeMenu = () => setIsOpen(false)

  const handlePhoneClick = (
    event: MouseEvent<HTMLAnchorElement>
  ) => {
    event.preventDefault()
    closeMenu()
    trackPhoneClick(event.currentTarget.href)
  }

  const handleWhatsAppClick = () => {
    closeMenu()
    trackWhatsAppClick()
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 overflow-visible border-b border-[#D6A83C]/20 bg-[#030B16]/95 text-white shadow-[0_8px_35px_rgba(0,0,0,0.35)] backdrop-blur-xl">

      {/* LINHA TECNOLÓGICA SUPERIOR */}
      <div className="absolute left-0 top-0 h-[2px] w-full overflow-hidden">
        <div className="h-full w-1/3 animate-[shimmer_5s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-[#35C9FF] to-transparent shadow-[0_0_12px_#35C9FF]" />
      </div>

      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-8 lg:px-12">

        <div className="flex h-20 items-center justify-between gap-4">

          {/* LOGO E IDENTIDADE */}
          <a
            href="#inicio"
            className="group relative flex shrink-0 items-center gap-3"
            onClick={closeMenu}
            aria-label="Jean Lucas Eletricista - Página inicial"
          >
            <div className="pointer-events-none absolute -inset-3 rounded-xl bg-[#168BFF]/0 blur-xl transition-all duration-500 group-hover:bg-[#168BFF]/15" />

            <div className="relative flex h-14 w-[76px] items-center justify-center">
              <Image
                src="/images/logo-jean-lucas-eletricista.webp"
                alt="Logo Jean Lucas Eletricista"
                width={180}
                height={60}
                priority
                className="relative z-10 h-14 w-auto object-contain transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(53,201,255,0.55)]"
              />
            </div>

            <div className="relative flex flex-col justify-center leading-none">
              <span className="text-[17px] font-black tracking-[0.08em] text-white transition-colors duration-300 group-hover:text-[#72D8FF] sm:text-lg">
                JEAN LUCAS
              </span>

              <span className="mt-1.5 text-[10px] font-bold tracking-[0.28em] text-[#E4B84D] sm:text-xs">
                ELETRICISTA
              </span>

              <span className="mt-1.5 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#35C9FF] via-[#E4B84D] to-transparent transition-all duration-500 group-hover:w-full group-hover:shadow-[0_0_10px_rgba(53,201,255,0.8)]" />
            </div>
          </a>

          {/* MENU DESKTOP */}
          <nav
            className="hidden items-center gap-4 lg:flex xl:gap-6"
            aria-label="Navegação principal"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="group relative py-3 text-sm font-semibold text-slate-300 transition-all duration-300 hover:text-[#72D8FF] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-[#35C9FF] after:to-[#E4B84D] after:shadow-[0_0_8px_rgba(53,201,255,0.7)] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}

            {/* TELEFONE */}
            <a
              href="tel:+5512982798846"
              onClick={handlePhoneClick}
              className="group relative flex items-center gap-2 whitespace-nowrap rounded-lg px-2 py-3 text-[#F0C65A] transition-all duration-300 hover:bg-[#168BFF]/10 hover:text-[#72D8FF]"
              aria-label="Ligar para Jean Lucas Eletricista"
            >
              <Phone
                size={17}
                className="transition-all duration-300 group-hover:rotate-12 group-hover:drop-shadow-[0_0_7px_rgba(53,201,255,0.9)]"
              />
              <span className="text-sm font-bold tracking-wide">
                (12) 98279-8846
              </span>
            </a>

            {/* WHATSAPP */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="group relative flex items-center gap-2 overflow-hidden rounded-lg border border-[#F2CC69] bg-gradient-to-b from-[#F0C65A] to-[#C99528] px-5 py-3 font-extrabold text-[#07111E] shadow-[0_5px_20px_rgba(214,168,60,0.18)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:border-[#FFE39A] hover:from-[#FFDA78] hover:to-[#E0AD3D] hover:shadow-[0_0_25px_rgba(240,198,90,0.4)]"
              aria-label="Entrar em contato pelo WhatsApp"
            >
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

              <MessageCircle
                size={18}
                className="relative z-10 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
              />

              <span className="relative z-10 text-sm">
                WhatsApp
              </span>
            </a>
          </nav>

          {/* BOTÃO MOBILE */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="relative rounded-lg border border-[#D6A83C]/40 bg-[#0B1B2C] p-2.5 text-[#F0C65A] shadow-[0_0_15px_rgba(53,201,255,0.05)] transition-all duration-300 hover:border-[#35C9FF] hover:bg-[#14283B] hover:text-[#72D8FF] hover:shadow-[0_0_18px_rgba(53,201,255,0.2)] lg:hidden"
            aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* MENU MOBILE */}
        {isOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-[#D6A83C]/20 bg-[#030B16] py-5 lg:hidden"
            aria-label="Navegação mobile"
          >
            <div className="flex flex-col gap-1">

              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="rounded-lg border-l-2 border-transparent px-4 py-3 font-semibold text-slate-200 transition-all duration-300 hover:border-[#35C9FF] hover:bg-[#102238] hover:text-[#72D8FF] hover:pl-6"
                >
                  {item.label}
                </a>
              ))}

              {/* TELEFONE MOBILE */}
              <a
                href="tel:+5512982798846"
                onClick={handlePhoneClick}
                className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-[#D6A83C]/50 bg-[#0B1B2C] px-5 py-3.5 font-bold text-[#F0C65A] transition-all duration-300 hover:border-[#35C9FF] hover:bg-[#14283B] hover:text-[#72D8FF]"
                aria-label="Ligar para Jean Lucas Eletricista"
              >
                <Phone size={19} />
                (12) 98279-8846
              </a>

              {/* WHATSAPP MOBILE */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="group relative mt-2 flex items-center justify-center gap-2 overflow-hidden rounded-lg border border-[#F2CC69] bg-gradient-to-b from-[#F0C65A] to-[#C99528] px-5 py-3.5 text-center font-extrabold text-[#07111E] transition-all duration-300 hover:from-[#FFDA78] hover:to-[#E0AD3D] hover:shadow-[0_0_20px_rgba(240,198,90,0.3)]"
                aria-label="Entrar em contato pelo WhatsApp"
              >
                <MessageCircle
                  size={20}
                  className="transition-transform duration-300 group-hover:rotate-12"
                />
                WhatsApp
              </a>

            </div>
          </nav>
        )}
      </div>

      {/* ACABAMENTO INFERIOR */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#35C9FF]/30 to-[#D6A83C]/40" />
    </header>
  )
}

export default Header
