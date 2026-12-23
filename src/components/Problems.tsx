
'use client'

import { useRef, useState } from 'react'
import {
  AlertCircle,
  Zap,
  Lightbulb,
  Wind,
  ShieldAlert,
  Box,
  Wrench,
  ArrowUpRight,
  ArrowLeftRight,
} from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { trackWhatsAppClick } from '../lib/googleAds'

const Problems = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const problemsRef = useRef<HTMLDivElement>(null)

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5512982798846'

  const problems = [
    {
      icon: AlertCircle,
      label: 'Tomada esquentando ou sem funcionar',
      message:
        'Olá, Jean! Estou com uma tomada esquentando ou sem funcionar e gostaria de solicitar uma avaliação em São José dos Campos.',
    },
    {
      icon: Zap,
      label: 'Interruptor com defeito',
      message:
        'Olá, Jean! Estou com um problema em um interruptor da minha residência e gostaria de solicitar um orçamento em São José dos Campos.',
    },
    {
      icon: Lightbulb,
      label: 'Chuveiro elétrico com problema',
      message:
        'Olá, Jean! Estou com um problema no chuveiro elétrico e gostaria de solicitar uma avaliação em São José dos Campos.',
    },
    {
      icon: ShieldAlert,
      label: 'Disjuntor desarmando',
      message:
        'Olá, Jean! Meu disjuntor está desarmando frequentemente e gostaria de solicitar uma avaliação em São José dos Campos.',
    },
    {
      icon: Lightbulb,
      label: 'Lâmpadas piscando ou sem energia',
      message:
        'Olá, Jean! Estou com problemas na iluminação da minha residência e gostaria de solicitar um orçamento em São José dos Campos.',
    },
    {
      icon: Wind,
      label: 'Instalação de ventilador',
      message:
        'Olá, Jean! Preciso instalar ou realizar manutenção em um ventilador de teto em São José dos Campos.',
    },
    {
      icon: Wrench,
      label: 'Problema na fiação elétrica',
      message:
        'Olá, Jean! Estou com um problema na fiação elétrica da minha residência e gostaria de solicitar uma avaliação em São José dos Campos.',
    },
    {
      icon: Box,
      label: 'Problema no quadro elétrico',
      message:
        'Olá, Jean! Estou com um problema no quadro elétrico da minha residência e gostaria de solicitar uma avaliação em São José dos Campos.',
    },
    {
      icon: Zap,
      label: 'Curto-circuito ou falta de energia',
      message:
        'Olá, Jean! Estou com um possível curto-circuito ou falta de energia na minha residência e gostaria de solicitar ajuda em São José dos Campos.',
    },
  ]

  const handleProblemClick = (message: string) => {
    const encodedMessage = encodeURIComponent(message)
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`

    trackWhatsAppClick()

    window.open(whatsappLink, '_blank', 'noopener,noreferrer')
  }

  const handleScroll = () => {
    const container = problemsRef.current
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

  const goToProblem = (index: number) => {
    const container = problemsRef.current
    const card = container?.children[index] as HTMLElement | undefined

    if (!container || !card) return

    container.scrollTo({
      left: card.offsetLeft,
      behavior: 'smooth',
    })
  }

  return (
    <section
      id="problemas"
      className="relative overflow-hidden bg-[#071426] py-10 md:py-20"
    >
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-20 h-64 w-64 rounded-full bg-[#FACC15]/[0.03] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 h-72 w-72 rounded-full bg-[#1E3A5F]/20 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-4">

        {/* Cabeçalho */}
        <div className="mb-8 text-center md:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1E3A5F] bg-[#102A46] px-3 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FACC15]" />
            <span className="text-[10px] font-semibold uppercase tracking-widest text-[#FACC15] md:text-xs">
              Atendimento elétrico residencial
            </span>
          </div>

          <h2 className="mb-3 text-2xl font-bold text-white md:text-4xl">
            Está com algum problema elétrico em casa?
          </h2>

          <p className="mx-auto max-w-2xl text-sm text-[#CBD5E1] md:text-lg">
            Problemas com tomadas, chuveiro, disjuntores, fiação ou falta de
            energia? Selecione uma opção e solicite seu orçamento pelo WhatsApp.
          </p>
        </div>

        {/* Carrossel mobile / Grade desktop */}
        <div
          ref={problemsRef}
          onScroll={handleScroll}
          className="
            -mx-4 mb-4 flex snap-x snap-mandatory gap-3
            overflow-x-auto overscroll-x-contain px-4 pb-3
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            md:mx-0 md:grid md:grid-cols-3 md:gap-4
            md:overflow-visible md:px-0 md:pb-0
            lg:grid-cols-5
          "
        >
          {problems.map((problem) => {
            const Icon = problem.icon

            return (
              <button
                key={problem.label}
                type="button"
                onClick={() => handleProblemClick(problem.message)}
                aria-label={`Solicitar atendimento: ${problem.label}`}
                className="
                  group relative flex min-h-[145px] w-[42vw]
                  max-w-[190px] shrink-0 snap-start
                  flex-col items-center justify-center
                  overflow-hidden rounded-xl border
                  border-[#1E3A5F] bg-[#102A46]
                  p-4 text-center
                  transition-all duration-300 ease-out
                  hover:-translate-y-1 hover:border-[#FACC15]
                  hover:shadow-[0_8px_30px_rgba(250,204,21,0.10)]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#FACC15]
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-[#071426]
                  md:min-h-[155px] md:w-auto md:max-w-none md:p-5
                "
              >
                {/* Brilho superior */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-[#FACC15] transition-transform duration-300 group-hover:scale-x-100"
                />

                {/* Ícone */}
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#FACC15]/20 bg-[#FACC15]/10 transition-all duration-300 group-hover:scale-110 group-hover:border-[#FACC15] group-hover:bg-[#FACC15] md:h-12 md:w-12">
                  <Icon
                    size={22}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="text-[#FACC15] transition-colors duration-300 group-hover:text-[#071426]"
                  />
                </div>

                {/* Descrição */}
                <p className="text-xs font-medium leading-snug text-white transition-colors duration-300 group-hover:text-[#FACC15] md:text-sm">
                  {problem.label}
                </p>

                {/* Indicador de interação */}
                <div className="absolute right-2 top-2 text-[#FACC15] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
                  <ArrowUpRight size={15} aria-hidden="true" />
                </div>
              </button>
            )
          })}
        </div>

        {/* Indicadores mobile */}
        <div className="mb-7 flex flex-col items-center gap-3 md:hidden">
          <div className="flex items-center gap-1.5">
            {problems.map((problem, index) => (
              <button
                key={problem.label}
                type="button"
                onClick={() => goToProblem(index)}
                aria-label={`Ir para problema ${index + 1}`}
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
            DESLIZE PARA VER TODOS OS PROBLEMAS
          </div>
        </div>

        {/* Chamada para ação */}
        <div className="text-center">
          <WhatsAppButton variant="cta" />

          <p className="mt-3 text-xs text-[#CBD5E1] md:text-sm">
            Solicite seu orçamento com Jean Lucas Eletricista em São José dos Campos.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Problems
