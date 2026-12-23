
'use client'

import { ChevronDown, HelpCircle } from 'lucide-react'
import { useId, useState } from 'react'
import WhatsAppButton from './WhatsAppButton'

const FAQ = () => {
  const faqs = [
    {
      question: 'Quais serviços de elétrica residencial você realiza em São José dos Campos?',
      answer:
        'A Jean Lucas Eletricista realiza instalações, manutenção e reparos elétricos residenciais em São José dos Campos - SP. Entre os serviços estão instalação de tomadas, interruptores, chuveiros elétricos, luminárias, ventiladores de teto, disjuntores, manutenção de quadros elétricos e reparos na fiação.',
    },
    {
      question: 'Quanto custa um serviço de eletricista em São José dos Campos?',
      answer:
        'O valor depende do tipo de serviço, das condições da instalação elétrica e da complexidade do trabalho. Entre em contato pelo WhatsApp, explique o que precisa e solicite um orçamento antes de iniciar o serviço.',
    },
    {
      question: 'Como solicitar um orçamento de eletricista residencial?',
      answer:
        'Você pode solicitar seu orçamento diretamente pelo WhatsApp. Envie uma mensagem explicando o problema elétrico ou o serviço que deseja realizar. Se possível, envie fotos ou vídeos para facilitar a avaliação inicial.',
    },
    {
      question: 'Vocês fazem instalação de chuveiro elétrico?',
      answer:
        'Sim. Realizamos instalação e substituição de chuveiros elétricos residenciais. O serviço pode incluir a verificação da fiação, das conexões, do disjuntor e dos demais componentes necessários para uma instalação adequada.',
    },
    {
      question: 'Por que o disjuntor fica desarmando?',
      answer:
        'Um disjuntor pode desarmar por diferentes motivos, como sobrecarga no circuito, curto-circuito, problemas na fiação ou falha em algum equipamento. É importante identificar a causa do problema antes de tentar religar o disjuntor repetidamente.',
    },
    {
      question: 'Quando é necessário trocar ou fazer manutenção no quadro elétrico?',
      answer:
        'A necessidade de manutenção, substituição ou adequação do quadro elétrico depende das condições da instalação, do estado dos componentes e da distribuição dos circuitos. Uma avaliação pode identificar quais serviços são necessários.',
    },
    {
      question: 'Vocês fazem instalação de tomadas e interruptores?',
      answer:
        'Sim. Realizamos instalação e substituição de tomadas, interruptores e pontos de luz em residências. Também atendemos problemas como tomadas aquecendo, mau contato, faíscas e componentes danificados.',
    },
    {
      question: 'Vocês fazem manutenção e reparos elétricos residenciais?',
      answer:
        'Sim. Realizamos manutenção e reparos em instalações elétricas residenciais em São José dos Campos, incluindo problemas em tomadas, interruptores, iluminação, fiação, disjuntores e quadros elétricos.',
    },
    {
      question: 'Vocês instalam ventiladores de teto?',
      answer:
        'Sim. Realizamos instalação de ventiladores de teto em residências, verificando as condições do ponto elétrico e as conexões necessárias para a instalação.',
    },
    {
      question: 'Quais regiões vocês atendem em São José dos Campos?',
      answer:
        'A Jean Lucas Eletricista atende serviços de elétrica residencial em toda São José dos Campos - SP. Entre em contato pelo WhatsApp para informar seu endereço e consultar a disponibilidade do atendimento.',
    },
    {
      question: 'O serviço de elétrica residencial possui garantia?',
      answer:
        'Sim. A Jean Lucas Eletricista oferece garantia para o serviço realizado, conforme as condições combinadas para cada atendimento. Entre em contato para esclarecer as condições referentes ao serviço solicitado.',
    },
  ]

  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const faqId = useId()

  const toggleFAQ = (index: number) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index
    )
  }

  return (
    <section
      id="faq"
      className="relative overflow-hidden py-10 md:py-14 bg-[#071426]"
    >
      {/* Brilhos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 w-64 h-64 rounded-full bg-[#1E3A5F]/20 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-4">

        {/* Cabeçalho compacto */}
        <div className="text-center max-w-3xl mx-auto mb-7">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#1E3A5F] bg-[#102A46] text-[#FACC15] text-[11px] font-semibold tracking-widest uppercase mb-3">
            <HelpCircle size={14} aria-hidden="true" />
            Dúvidas frequentes
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Perguntas Frequentes sobre Serviços de Eletricista
          </h2>

          <p className="text-sm md:text-base text-[#CBD5E1] leading-relaxed">
            Tire suas dúvidas sobre instalações, manutenção e reparos
            elétricos residenciais em São José dos Campos.
          </p>
        </div>

        {/* Lista compacta */}
        <div className="max-w-3xl mx-auto space-y-2">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            const answerId = `${faqId}-answer-${index}`
            const questionId = `${faqId}-question-${index}`

            return (
              <div
                key={faq.question}
                className={`
                  group overflow-hidden rounded-lg
                  border transition-all duration-300
                  ${
                    isOpen
                      ? 'bg-[#102A46] border-[#FACC15]/60 shadow-[0_4px_18px_rgba(250,204,21,0.05)]'
                      : 'bg-[#102A46]/70 border-[#1E3A5F] hover:border-[#FACC15]/50'
                  }
                `}
              >
                <button
                  id={questionId}
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3 md:px-5 md:py-3.5 text-left"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                >
                  <span
                    className={`text-[13px] md:text-sm font-semibold leading-snug transition-colors ${
                      isOpen
                        ? 'text-[#FACC15]'
                        : 'text-white group-hover:text-[#FACC15]'
                    }`}
                  >
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={17}
                    aria-hidden="true"
                    className={`flex-shrink-0 text-[#FACC15] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    className="px-4 md:px-5 pb-3.5"
                  >
                    <div className="border-t border-[#1E3A5F] pt-3">
                      <p className="text-[13px] text-[#CBD5E1] leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* CTA compacto */}
        <div className="text-center mt-7">
          <p className="text-xs text-[#CBD5E1] mb-3">
            Ainda tem dúvidas? Entre em contato.
          </p>

          <WhatsAppButton
            variant="cta"
            text="Falar com o eletricista"
          />
        </div>

      </div>
    </section>
  )
}

export default FAQ
