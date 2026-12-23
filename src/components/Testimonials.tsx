
'use client'

import { MapPin, ExternalLink, Star, MessageSquareQuote } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'

const Testimonials = () => {
  const reviews = [
    {
      name: 'José Campos',
      text: 'Ótimo preço. Organizado e atencioso.',
      date: 'Há 1 semana',
    },
    {
      name: 'Karen Adrielly',
      text: 'Cliente que avaliou o atendimento com 5 estrelas no Google.',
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
      text: 'O Jean nos atendeu muito bem! Necessitamos de eletricista no meio do feriado e ele foi super prestativo e atencioso...',
      date: 'Há 8 semanas',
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

  return (
    <section
      id="avaliacoes"
      className="relative overflow-hidden py-16 md:py-24 bg-[#071426]"
    >
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-0 w-72 h-72 rounded-full bg-[#FACC15]/[0.03] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-72 h-72 rounded-full bg-[#1E3A5F]/30 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-4">

        {/* Cabeçalho */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1E3A5F] bg-[#102A46] text-[#FACC15] text-xs font-semibold tracking-widest uppercase mb-5">
            <MapPin size={16} aria-hidden="true" />
            Avaliações no Google
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
            Avaliações da Jean Lucas Eletricista no Google
          </h2>

          <p className="text-lg text-[#CBD5E1] leading-relaxed">
            A opinião dos clientes é importante. Confira experiências
            compartilhadas por pessoas que já contrataram nossos serviços
            em São José dos Campos.
          </p>

          {/* Indicador de avaliações */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={21}
                  fill="#FACC15"
                  stroke="#FACC15"
                  aria-hidden="true"
                />
              ))}
            </div>

            <span className="text-white font-semibold">
              5 estrelas nas avaliações enviadas
            </span>
          </div>
        </div>

        {/* Grade de avaliações */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((review) => (
            <article
              key={review.name}
              className="
                group relative overflow-hidden
                flex flex-col
                p-6
                bg-[#102A46]
                border border-[#1E3A5F]
                rounded-2xl
                transition-all duration-300
                hover:-translate-y-1
                hover:border-[#FACC15]
                hover:shadow-[0_10px_30px_rgba(250,204,21,0.08)]
              "
            >
              {/* Linha luminosa */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#FACC15] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              {/* Estrelas */}
              <div className="flex items-center gap-1 mb-5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={17}
                    fill="#FACC15"
                    stroke="#FACC15"
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Comentário */}
              <div className="flex-1">
                <MessageSquareQuote
                  size={23}
                  className="text-[#FACC15]/70 mb-3"
                  aria-hidden="true"
                />

                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {review.text}
                </p>
              </div>

              {/* Identificação */}
              <div className="border-t border-[#1E3A5F] mt-6 pt-4">
                <p className="text-white font-semibold text-sm">
                  {review.name}
                </p>

                <div className="flex items-center justify-between gap-2 mt-2">
                  <span className="text-xs text-[#94A3B8]">
                    {review.date}
                  </span>

                  <span className="text-xs text-[#FACC15] font-medium">
                    Google
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Link para o Google */}
        <div className="text-center mt-12">
          <a
            href="https://share.google/slNMDMZYIq0BFv93d"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver avaliações da Jean Lucas Eletricista no Google (abre em nova aba)"
            className="
              inline-flex items-center justify-center gap-3
              px-7 py-4
              bg-[#FACC15]
              text-[#071426]
              font-bold
              rounded-xl
              transition-all duration-300
              hover:bg-[#EAB308]
              hover:-translate-y-1
              hover:shadow-[0_8px_25px_rgba(250,204,21,0.20)]
            "
          >
            Ver todas as avaliações no Google
            <ExternalLink size={18} aria-hidden="true" />
          </a>
        </div>

        {/* CTA WhatsApp */}
        <div className="text-center mt-14 pt-10 border-t border-[#1E3A5F]">
          <p className="text-sm text-[#CBD5E1] mb-5">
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
