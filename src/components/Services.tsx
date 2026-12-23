
'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import {
  Zap,
  Lightbulb,
  Wind,
  Wrench,
  ShieldAlert,
  Box,
  ArrowLeftRight,
} from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const servicesRef = useRef<HTMLDivElement>(null)

  const services = [
    {
      image: '/images/servico-tomadas.webp',
      icon: Zap,
      title: 'Instalação de Tomadas e Interruptores',
      description:
        'Instalação, troca e manutenção de tomadas e interruptores. Soluções para pontos de energia, mau contato e problemas nas conexões elétricas.',
    },
    {
      image: '/images/servico-chuveiro.webp',
      icon: Lightbulb,
      title: 'Instalação de Chuveiro Elétrico',
      description:
        'Instalação e substituição de chuveiros elétricos, com verificação das conexões, fiação e condições do circuito para maior segurança.',
    },
    {
      image: '/images/servico-iluminacao.webp',
      icon: Lightbulb,
      title: 'Instalação de Luminárias e Iluminação',
      description:
        'Instalação e substituição de luminárias, plafons, arandelas e pontos de luz para iluminação residencial.',
    },
    {
      image: '/images/servico-ventilar.webp',
      icon: Wind,
      title: 'Instalação de Ventilador de Teto',
      description:
        'Instalação e manutenção de ventiladores de teto, incluindo montagem, conexões elétricas e verificação do ponto de instalação.',
    },
    {
      image: '/images/servico-disjuntor.webp',
      icon: ShieldAlert,
      title: 'Troca e Instalação de Disjuntores',
      description:
        'Substituição e instalação de disjuntores elétricos, com avaliação do circuito e identificação de possíveis sobrecargas e falhas.',
    },
    {
      image: '/images/servico-quadro-eletrico.webp',
      icon: Box,
      title: 'Manutenção de Quadros Elétricos',
      description:
        'Manutenção, organização e reparos em quadros de distribuição elétrica, com avaliação de disjuntores, conexões e circuitos.',
    },
    {
      image: '/images/servico-fiacao.webp',
      icon: Zap,
      title: 'Instalação e Reparos na Fiação Elétrica',
      description:
        'Instalação e manutenção de fiação elétrica residencial, correção de conexões e reparos em circuitos e pontos de energia.',
    },
    {
      image: '/images/servico-manutencao.webp',
      icon: Wrench,
      title: 'Manutenção e Reparos Elétricos Residenciais',
      description:
        'Diagnóstico e reparo de problemas elétricos em residências, como curto-circuito, mau contato, falhas na instalação e falta de energia.',
    },
  ]

  const handleScroll = () => {
    const container = servicesRef.current
    if (!container) return

    const cards = Array.from(container.children) as HTMLElement[]

    let closestIndex = 0
    let closestDistance = Infinity

    cards.forEach((card, index) => {
      const distance = Math.abs(
        card.offsetLeft - container.scrollLeft
      )

      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = index
      }
    })

    setActiveIndex(closestIndex)
  }

  const goToService = (index: number) => {
    const container = servicesRef.current
    const card = container?.children[index] as HTMLElement | undefined

    if (!container || !card) return

    container.scrollTo({
      left: card.offsetLeft,
      behavior: 'smooth',
    })
  }

  return (
    <section
      id="servicos"
      className="bg-[#071426] py-10 md:py-20"
    >
      <div className="container mx-auto px-4">

        {/* Cabeçalho */}
        <div className="mb-8 text-center md:mb-12">
          <h2 className="mb-3 text-2xl font-bold text-[#FFFFFF] md:text-4xl">
            Serviços de Elétrica Residencial em São José dos Campos
          </h2>

          <p className="mx-auto max-w-2xl text-sm text-[#CBD5E1] md:text-lg">
            Eletricista residencial para instalações, troca de componentes,
            manutenção e reparos elétricos em toda São José dos Campos - SP.
          </p>
        </div>

        {/* Carrossel mobile / Grid desktop */}
        <div
          ref={servicesRef}
          onScroll={handleScroll}
          className="
            -mx-4 mb-5 flex snap-x snap-mandatory gap-4
            overflow-x-auto overscroll-x-contain px-4 pb-3
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            md:mx-0 md:grid md:grid-cols-2 md:gap-6
            md:overflow-visible md:px-0 md:pb-0
            lg:grid-cols-4
          "
        >
          {services.map((service) => {
            const Icon = service.icon

            return (
              <div
                key={service.image}
                className="
                  group relative w-[82vw] max-w-[340px] shrink-0
                  snap-start overflow-hidden rounded-xl
                  border border-[#1E3A5F] bg-[#102A46]
                  transition-all duration-300
                  hover:-translate-y-1 hover:border-[#FACC15]
                  hover:shadow-[0_0_25px_rgba(250,204,21,0.10)]
                  md:w-auto md:max-w-none
                "
              >

                {/* Imagem */}
                <div className="relative h-40 w-full overflow-hidden md:h-44">
                  <Image
                    src={service.image}
                    alt={`${service.title} residencial em São José dos Campos`}
                    fill
                    sizes="(max-width: 768px) 82vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/70 via-transparent to-transparent" />

                  {/* Brilho decorativo */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-tr from-[#FACC15]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>

                {/* Conteúdo */}
                <div className="p-4 md:p-5">

                  {/* Ícone */}
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg border border-[#FACC15]/20 bg-[#FACC15]/10 transition-all duration-300 group-hover:scale-110 group-hover:border-[#FACC15] group-hover:bg-[#FACC15]">
                    <Icon
                      size={20}
                      aria-hidden="true"
                      className="text-[#FACC15] transition-colors duration-300 group-hover:text-[#071426]"
                    />
                  </div>

                  {/* Título */}
                  <h3 className="mb-2 text-base font-semibold text-[#FFFFFF] transition-colors duration-300 group-hover:text-[#FACC15] md:text-lg">
                    {service.title}
                  </h3>

                  {/* Descrição */}
                  <p className="text-xs leading-relaxed text-[#CBD5E1] md:text-sm">
                    {service.description}
                  </p>

                  {/* Linha decorativa */}
                  <div
                    aria-hidden="true"
                    className="mt-4 h-[2px] w-8 rounded-full bg-[#FACC15]/50 transition-all duration-500 group-hover:w-16 group-hover:bg-[#FACC15]"
                  />

                </div>
              </div>
            )
          })}
        </div>

        {/* Indicadores mobile */}
        <div className="mb-7 flex flex-col items-center gap-3 md:hidden">

          <div className="flex items-center gap-1.5">
            {services.map((service, index) => (
              <button
                key={service.image}
                type="button"
                onClick={() => goToService(index)}
                aria-label={`Ir para serviço ${index + 1}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? 'w-7 bg-[#FACC15]'
                    : 'w-1.5 bg-[#64748B] hover:bg-[#CBD5E1]'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 text-[10px] font-medium tracking-wide text-[#94A3B8]">
            <ArrowLeftRight
              size={14}
              aria-hidden="true"
              className="text-[#FACC15]"
            />
            DESLIZE PARA VER TODOS OS SERVIÇOS
          </div>

        </div>

        {/* CTA */}
        <div className="text-center">
          <WhatsAppButton
            variant="cta"
            text="Solicitar orçamento"
          />

          <p className="mt-3 text-xs text-[#CBD5E1] md:text-sm">
            Precisa de um eletricista residencial em São José dos Campos?
          </p>
        </div>

      </div>
    </section>
  )
}

export default Services
