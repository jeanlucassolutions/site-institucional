
'use client'

import {
  AlertCircle,
  Zap,
  Lightbulb,
  Wind,
  ShieldAlert,
  Box,
  Wrench,
  ArrowUpRight,
} from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'
import { trackWhatsAppClick } from '../lib/googleAds'

const Problems = () => {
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

  return (
    <section
      id="problemas"
      className="relative overflow-hidden py-16 md:py-24 bg-[#071426]"
    >
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-0 w-64 h-64 rounded-full bg-[#FACC15]/[0.03] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 w-72 h-72 rounded-full bg-[#1E3A5F]/20 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-4">

        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full border border-[#1E3A5F] bg-[#102A46]">
            <span className="w-2 h-2 rounded-full bg-[#FACC15] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest uppercase text-[#FACC15]">
              Atendimento elétrico residencial
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Está com algum problema elétrico em casa?
          </h2>

          <p className="text-lg text-[#CBD5E1] max-w-2xl mx-auto">
            Problemas com tomadas, chuveiro, disjuntores, fiação ou falta de
            energia? Selecione uma opção e solicite seu orçamento pelo WhatsApp.
          </p>
        </div>

        {/* Grade interativa */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-12">
          {problems.map((problem) => {
            const Icon = problem.icon

            return (
              <button
                key={problem.label}
                type="button"
                onClick={() => handleProblemClick(problem.message)}
                aria-label={`Solicitar atendimento: ${problem.label}`}
                className="
                  group relative min-h-[150px] overflow-hidden
                  p-5 md:p-6
                  bg-[#102A46]
                  border border-[#1E3A5F]
                  rounded-xl
                  flex flex-col items-center justify-center
                  text-center cursor-pointer
                  transition-all duration-300 ease-out
                  hover:-translate-y-1
                  hover:border-[#FACC15]
                  hover:shadow-[0_8px_30px_rgba(250,204,21,0.10)]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#FACC15]
                  focus-visible:ring-offset-2
                  focus-visible:ring-offset-[#071426]
                "
              >
                {/* Brilho superior */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-full h-[2px] bg-[#FACC15] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                />

                {/* Ícone */}
                <div className="relative w-12 h-12 bg-[#FACC15]/10 border border-[#FACC15]/20 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#FACC15] group-hover:border-[#FACC15] group-hover:scale-110">
                  <Icon
                    size={23}
                    strokeWidth={1.8}
                    className="text-[#FACC15] group-hover:text-[#071426] transition-colors duration-300"
                  />
                </div>

                {/* Descrição */}
                <p className="text-sm font-medium text-white group-hover:text-[#FACC15] transition-colors duration-300">
                  {problem.label}
                </p>

                {/* Indicador de interação */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={16} className="text-[#FACC15]" />
                </div>
              </button>
            )
          })}
        </div>

        {/* Chamada para ação */}
        <div className="text-center">
          <WhatsAppButton variant="cta" />

          <p className="text-sm text-[#CBD5E1] mt-4">
            Solicite seu orçamento com Jean Lucas Eletricista em São José dos Campos.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Problems
