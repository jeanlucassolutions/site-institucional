
'use client'

import { ChevronDown, HelpCircle, ArrowLeftRight } from 'lucide-react'
import { useId, useRef, useState } from 'react'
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
  const [activeIndex, setActiveIndex] = useState(0)

  const faqId = useId()
  const carouselRef = useRef<HTMLDivElement>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index
    )
  }

  const handleScroll = () => {
    const container = carouselRef.current
    if (!container) return

    const cards = Array.from(container.children) as HTMLElement[]

    let closestIndex = 0
    let closestDistance = Infinity

    cards.forEach((card, index) => {
      const distance = Math.abs(card.offsetLeft - container.scrollLeft)

      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = index
      }
    })

    setActiveIndex(closestIndex)
  }

  const goToFAQ = (index: number) => {
    const container = carouselRef.current
    if (!container) return

    const card = container.children[index] as HTMLElement
    if (!card) return

    container.scrollTo({
      left: card.offsetLeft,
      behavior: 'smooth',
    })

    setActiveIndex(index)
  }

  const FAQItem = ({
    faq,
    index,
  }: {
    faq: (typeof faqs)[number]
    index: number
  }) => {
    const isOpen = openIndex === index
    const answerId = `${faqId}-answer-${index}`
    const questionId = `${faqId}-question-${index}`

    return (
      <div
        className={`
          group overflow-hidden rounded-xl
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
          className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left md:px-5"
          aria-expanded={isOpen}
          aria-controls={answerId}
        >
          <span
            className={`text-[13px] font-semibold leading-snug transition-colors md:text-sm ${
              isOpen
                ? 'text-[#FACC15]'
                : 'text-white group-hover:text-[#FACC15]'
            }`}
          >
            {faq.question}
          </span>

          <ChevronDown
            size={18}
            aria-hidden="true"
            className={`flex-shrink-0 text-[#FACC15] transition-transform duration-300 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        <div
          id={answerId}
          role="region"
          aria-labelledby={questionId}
          hidden={!isOpen}
          className="px-4 pb-4 md:px-5"
        >
          <div className="border-t border-[#1E3A5F] pt-3">
            <p className="text-[13px] leading-relaxed text-[#CBD5E1]">
              {faq.answer}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#071426] py-10 md:py-14"
    >
      {/* Brilho decorativo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-64 w-64 rounded-full bg-[#1E3A5F]/20 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-4">

        {/* Cabeçalho */}
        <div className="mx-auto mb-7 max-w-3xl text-center md:mb-9">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1E3A5F] bg-[#102A46] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#FACC15]">
            <HelpCircle size={14} aria-hidden="true" />
            Dúvidas frequentes
          </div>

          <h2 className="mb-3 text-2xl font-bold text-white md:text-3xl">
            Perguntas Frequentes sobre Serviços de Eletricista
          </h2>

          <p className="text-sm leading-relaxed text-[#CBD5E1] md:text-base">
            Tire suas dúvidas sobre instalações, manutenção e reparos
            elétricos residenciais em São José dos Campos.
          </p>
        </div>

        {/* CARROSSEL MOBILE */}
        <div className="md:hidden">
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="w-[84vw] max-w-[350px] shrink-0 snap-center"
              >
                <div className="flex min-h-[190px] flex-col justify-between rounded-xl border border-[#1E3A5F] bg-[#102A46]/70 p-4 transition-all duration-300">
                  <div>
                    <span className="mb-3 inline-flex rounded-md border border-[#1E3A5F] bg-[#071426] px-2 py-1 text-[10px] font-bold tracking-wider text-[#FACC15]">
                      PERGUNTA {String(index + 1).padStart(2, '0')}
                    </span>

                    <FAQItem faq={faq} index={index} />
                  </div>

                  <p className="mt-3 text-[10px] text-[#94A3B8]">
                    Toque na pergunta para ver a resposta.
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Indicadores */}
          <div className="mt-2 flex items-center justify-center gap-2">
            {faqs.map((faq, index) => (
              <button
                key={faq.question}
                type="button"
                onClick={() => goToFAQ(index)}
                aria-label={`Ver pergunta ${index + 1}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index
                    ? 'w-7 bg-[#FACC15]'
                    : 'w-2 bg-[#1E3A5F] hover:bg-[#64748B]'
                }`}
              />
            ))}
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-[10px] font-semibold tracking-widest text-[#94A3B8]">
            <ArrowLeftRight size={14} className="text-[#FACC15]" />
            DESLIZE PARA VER TODAS AS PERGUNTAS
          </div>
        </div>

        {/* DESKTOP: LISTA ORIGINAL */}
        <div className="mx-auto hidden max-w-3xl space-y-2 md:block">
          {faqs.map((faq, index) => (
            <FAQItem key={faq.question} faq={faq} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-7 text-center md:mt-9">
          <p className="mb-3 text-xs text-[#CBD5E1]">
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
