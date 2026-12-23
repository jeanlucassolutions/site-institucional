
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
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#D6A83C]/20 bg-[#030B16]/95 text-white shadow-[0_8px_35px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12">
        <div className="flex h-20 items-center justify-between">

          {/* LOGO E IDENTIDADE DA MARCA */}
          <a
            href="#inicio"
            className="group flex shrink-0 items-center gap-3"
            onClick={closeMenu}
            aria-label="Jean Lucas Eletricista - Página inicial"
          >
            <div className="relative flex h-14 w-[76px] items-center justify-center">
              <Image
                src="/images/logo-jean-lucas-eletricista.webp"
                alt="Logo Jean Lucas Eletricista"
                width={180}
                height={60}
                priority
                className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-col justify-center leading-none">
              <span className="text-[17px] font-black tracking-[0.08em] text-white sm:text-lg">
                JEAN LUCAS
              </span>

              <span className="mt-1.5 text-[10px] font-bold tracking-[0.28em] text-[#E4B84D] sm:text-xs">
                ELETRICISTA
              </span>

              <span className="mt-1.5 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#E4B84D] to-transparent transition-all duration-300 group-hover:w-full" />
            </div>
          </a>

          {/* MENU DESKTOP */}
          <nav
            className="hidden items-center gap-5 lg:flex xl:gap-7"
            aria-label="Navegação principal"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="relative py-2 text-sm font-semibold text-slate-300 transition-colors duration-300 hover:text-[#F0C65A] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#D6A83C] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </a>
            ))}

            {/* LIGAR AGORA */}
            <a
              href="tel:+5512982798846"
              onClick={handlePhoneClick}
              className="flex items-center gap-2 rounded-lg border border-[#D6A83C]/70 bg-[#0B1B2C] px-4 py-2.5 font-bold text-[#F0C65A] shadow-[0_0_18px_rgba(214,168,60,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F0C65A] hover:bg-[#14283B] hover:shadow-[0_0_20px_rgba(214,168,60,0.15)]"
              aria-label="Ligar para Jean Lucas Eletricista"
            >
              <Phone size={17} />
              <span className="text-sm">Ligar agora</span>
            </a>

            {/* ORÇAMENTO */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleWhatsAppClick}
              className="flex items-center gap-2 rounded-lg border border-[#F2CC69] bg-gradient-to-b from-[#F0C65A] to-[#C99528] px-5 py-2.5 font-extrabold text-[#07111E] shadow-[0_5px_20px_rgba(214,168,60,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#FFDA78] hover:to-[#E0AD3D] hover:shadow-[0_8px_25px_rgba(214,168,60,0.28)]"
              aria-label="Solicitar orçamento pelo WhatsApp"
            >
              <MessageCircle size={18} />
              <span className="text-sm">Orçamento</span>
            </a>
          </nav>

          {/* BOTÃO MOBILE */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg border border-[#D6A83C]/30 bg-[#0B1B2C] p-2.5 text-[#F0C65A] transition-all hover:border-[#D6A83C] hover:bg-[#14283B] lg:hidden"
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
                  className="rounded-lg border-l-2 border-transparent px-4 py-3 font-semibold text-slate-200 transition-all hover:border-[#D6A83C] hover:bg-[#102238] hover:text-[#F0C65A]"
                >
                  {item.label}
                </a>
              ))}

              {/* LIGAR AGORA - MOBILE */}
              <a
                href="tel:+5512982798846"
                onClick={handlePhoneClick}
                className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-[#D6A83C]/70 bg-[#0B1B2C] px-5 py-3.5 font-bold text-[#F0C65A] transition-all hover:bg-[#14283B]"
                aria-label="Ligar para Jean Lucas Eletricista"
              >
                <Phone size={20} />
                Ligar agora
              </a>

              {/* WHATSAPP - MOBILE */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-[#F2CC69] bg-gradient-to-b from-[#F0C65A] to-[#C99528] px-5 py-3.5 text-center font-extrabold text-[#07111E] transition-all hover:from-[#FFDA78] hover:to-[#E0AD3D]"
                aria-label="Solicitar orçamento pelo WhatsApp"
              >
                <MessageCircle size={20} />
                Solicitar orçamento
              </a>

            </div>
          </nav>
        )}
      </div>

      {/* ACABAMENTO INFERIOR */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D6A83C]/50 to-transparent" />
    </header>
  )
}

export default Header
