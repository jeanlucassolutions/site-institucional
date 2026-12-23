
'use client'

import { useRef, useState } from 'react'

import {
  MapPin,
  ExternalLink,
  Star,
  MessageSquare,
  Clock,
  ArrowLeftRight,
} from 'lucide-react'

import WhatsAppButton from './WhatsAppButton'

const Testimonials = () => {
  const carouselRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const reviews = [
    {
      name: 'José Campos',
      text: 'Ótimo preço. Organizado e atencioso.',
      date: 'Há 1 semana',
    },
    {
      name: 'Karen Adrielly',
      text: null,
      date: 'Há 6 semanas',
    },
    {
      name: 'Anderson Felipe',
      text: 'Muito bom profissional educado, atencioso, organizado com certeza vou indicar o serviço dele.',
      date: 'Há 6 semanas',
    },
    {
      name: 'Rachel Costa',
      text: 'Me atendeu no mesmo dia, foi super cordial e executou um bom trabalho. Recomendo.',
      date: 'Há 7 semanas',
    },
    {
      name: 'Zombie',
      text: 'Serviço rápido, com preço justo e excelente qualidade.',
      date: 'Há 8 semanas',
    },
    {
      name: 'Ana Carolina Zanin Garcia (Carol Zanin)',
      text: 'O Jean nos atendeu muito bem! Necessitamos de eletricista no meio do feriado e ele foi super prestativo e atencioso, saiu para comprar os conectores que necessitava e voltou para finalizar o trabalho de forma mais rápida e segura. Por fim ainda ficou preocupado com a limpeza e organização do local onde efetuou o trabalho. Recomendo e caso precise no futuro já tenho o contato salvo e certeza acionarei ele novamente.',
      date: 'Há 8 semanas',
      responseTime: '0–1 hora',
      featured: true,
    },
    {
      name: 'Vitoria Santos',
      text: 'Recomendo muito muito gentil fez o trabalho muito bom recomendo muito.',
      date: 'Há 8 semanas',
    },
    {
      name: 'Deverson Oliveira',
      text: 'Resolveu meu problema indico a todos.',
      date: 'Há 13 semanas',
    },
  ]

  const regularReviews = reviews.filter((review) => !review.featured)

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

  const goToReview = (index: number) => {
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

  const Stars = ({ size = 17 }: { size?: number }) => (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          fill="#FACC15"
          stroke="#FACC15"
          aria-hidden="true"
        />
      ))}
    </div>
  )

  const ReviewCard = ({ review }: { review: (typeof reviews)[number] }) => (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 ${
        review.featured
          ? 'border-[#FACC15]/50 bg-[#102A46] shadow-[0_10px_35px_rgba(250,204,21,0.07)]'
          : 'border-[#1E3A5F] bg-[#102A46] hover:border-[#FACC15]/60 hover:shadow-[0_10px_30px_rgba(250,204,21,0.08)]'
      }`}
    >
      <div
        aria-hidden="true"
        className={`absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#FACC15] to-transparent ${
          review.featured
            ? 'opacity-100'
            : 'opacity-0 transition-opacity duration-300 group-hover:opacity-100'
        }`}
      />

      {review.featured && (
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#FACC15]">
            <MessageSquare size={15} aria-hidden="true" />
            Depoimento em destaque
          </span>

          <span className="text-[10px] text-[#94A3B8]">
            Google
          </span>
        </div>
      )}

      <Stars size={17} />

      <MessageSquare
        size={21}
        className="mb-3 mt-4 text-[#FACC15]/70"
        aria-hidden="true"
      />

      <p className="flex-1 text-sm leading-relaxed text-[#CBD5E1]">
        {review.text || 'Avaliação de 5 estrelas, sem comentário escrito.'}
      </p>

      <div className="mt-5 border-t border-[#1E3A5F] pt-4">
        <p className="text-sm font-semibold text-white">
          {review.name}
        </p>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[#94A3B8]">
            {review.date}
          </span>

          {!review.featured && (
            <span className="text-xs font-medium text-[#FACC15]">
              Google
            </span>
          )}
        </div>

        {review.featured && review.responseTime && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#1E3A5F] bg-[#071426] px-3 py-2">
            <Clock
              size={15}
              className="text-[#FACC15]"
              aria-hidden="true"
            />

            <span className="text-xs text-[#CBD5E1]">
              Tempo de resposta: {review.responseTime}
            </span>
          </div>
        )}
      </div>
    </article>
  )

  return (
    <section
      id="avaliacoes"
      className="relative overflow-hidden bg-[#071426] py-14 md:py-20"
    >
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-10 h-72 w-72 rounded-full bg-[#FACC15]/[0.03] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#1E3A5F]/30 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-4">

        {/* Cabeçalho */}
        <div className="mx-auto mb-9 max-w-3xl text-center md:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#1E3A5F] bg-[#102A46] px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-[#FACC15] md:text-xs">
            <MapPin size={15} aria-hidden="true" />
            Avaliações no Google
          </div>

          <h2 className="mb-4 text-2xl font-bold text-white md:text-4xl">
            Avaliações da Jean Lucas Eletricista no Google
          </h2>

          <p className="text-sm leading-relaxed text-[#CBD5E1] md:text-lg">
            A opinião dos clientes é importante. Confira experiências
            compartilhadas por pessoas que já contrataram nossos serviços
            em São José dos Campos.
          </p>

          {/* Indicador de avaliações */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Stars size={19} />

            <span className="text-sm font-semibold text-white">
              8 avaliações de 5 estrelas enviadas
            </span>
          </div>
        </div>

        {/* CARROSSEL MOBILE */}
        <div className="md:hidden">
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reviews.map((review) => (
              <div
                key={review.name}
                className="w-[84vw] max-w-[350px] shrink-0 snap-center"
              >
                <ReviewCard review={review} />
              </div>
            ))}
          </div>

          {/* Indicadores */}
          <div className="mt-3 flex items-center justify-center gap-2">
            {reviews.map((review, index) => (
              <button
                key={review.name}
                type="button"
                onClick={() => goToReview(index)}
                aria-label={`Ver avaliação ${index + 1}`}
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
            DESLIZE PARA VER AS AVALIAÇÕES
          </div>
        </div>

        {/* DESKTOP: DEPOIMENTO EM DESTAQUE */}
        <div className="hidden md:block">
          {reviews
            .filter((review) => review.featured)
            .map((review) => (
              <article
                key={review.name}
                className="relative mx-auto mb-8 max-w-4xl overflow-hidden rounded-2xl border border-[#FACC15]/50 bg-[#102A46] p-8 shadow-[0_10px_40px_rgba(250,204,21,0.07)] lg:p-10"
              >
                <div
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#FACC15] to-transparent"
                />

                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FACC15]">
                    <MessageSquare size={17} aria-hidden="true" />
                    Depoimento em destaque
                  </span>

                  <span className="text-xs text-[#94A3B8]">
                    Avaliação no Google
                  </span>
                </div>

                <Stars size={19} />

                <p className="mb-7 mt-5 text-base leading-relaxed text-white lg:text-lg">
                  “{review.text}”
                </p>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1E3A5F] pt-5">
                  <div>
                    <p className="font-bold text-white">
                      {review.name}
                    </p>

                    <p className="mt-1 text-xs text-[#94A3B8]">
                      {review.date}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-lg border border-[#1E3A5F] bg-[#071426] px-3 py-2">
                    <Clock
                      size={16}
                      className="text-[#FACC15]"
                      aria-hidden="true"
                    />

                    <span className="text-xs text-[#CBD5E1]">
                      Tempo de resposta: {review.responseTime}
                    </span>
                  </div>
                </div>
              </article>
            ))}
        </div>

        {/* DESKTOP: DEMAIS AVALIAÇÕES */}
        <div className="hidden gap-5 sm:grid-cols-2 md:grid lg:grid-cols-4">
          {regularReviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>

        {/* Link para o Google */}
        <div className="mt-9 text-center md:mt-12">
          <a
            href="https://share.google/slNMDMZYIq0BFv93d"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver avaliações da Jean Lucas Eletricista no Google (abre em nova aba)"
            className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#FACC15] px-6 py-3.5 text-sm font-bold text-[#071426] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EAB308] hover:shadow-[0_8px_25px_rgba(250,204,21,0.20)] md:px-7 md:py-4"
          >
            Ver todas as avaliações no Google
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        </div>

        {/* CTA WhatsApp */}
        <div className="mt-10 border-t border-[#1E3A5F] pt-8 text-center md:mt-14 md:pt-10">
          <p className="mb-5 text-sm text-[#CBD5E1]">
            Precisa de instalações, manutenção ou reparos elétricos?
          </p>

          <WhatsAppButton
            variant="cta"
            text="Solicitar orçamento pelo WhatsApp"
          />
        </div>

      </div>
    </section>
  )
}

export default Testimonials
