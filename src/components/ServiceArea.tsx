
'use client'

import { MapPin, Navigation, ArrowUpRight } from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'

const ServiceArea = () => {
  return (
    <section
      id="atendimento"
      className="relative overflow-hidden py-16 md:py-24 bg-[#071426] text-white"
    >
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-72 h-72 rounded-full bg-[#FACC15]/[0.03] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-72 h-72 rounded-full bg-[#1E3A5F]/30 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-4">

        {/* Cabeçalho */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1E3A5F] bg-[#102A46] text-[#FACC15] font-semibold text-xs tracking-widest uppercase mb-5">
            <MapPin size={17} aria-hidden="true" />
            Área de atendimento
          </div>

          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
            Eletricista Residencial em Toda São José dos Campos - SP
          </h2>

          <p className="text-lg text-[#CBD5E1] max-w-2xl mx-auto leading-relaxed">
            Serviços de instalações, manutenção e reparos elétricos
            residenciais para casas e apartamentos em toda São José dos Campos.
          </p>
        </div>

        {/* Card de localização */}
        <div className="max-w-3xl mx-auto">
          <div className="group relative overflow-hidden bg-[#102A46] border border-[#1E3A5F] rounded-2xl p-8 md:p-10 backdrop-blur-sm text-center transition-all duration-300 hover:border-[#FACC15]/60 hover:shadow-[0_15px_40px_rgba(250,204,21,0.07)]">

            {/* Brilho decorativo */}
            <div
              aria-hidden="true"
              className="absolute -top-24 right-0 w-64 h-64 rounded-full bg-[#FACC15]/[0.04] blur-3xl"
            />

            <div className="relative z-10">

              {/* Ícone de localização */}
              <div className="w-16 h-16 bg-[#FACC15]/10 border border-[#FACC15]/30 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-[#FACC15] group-hover:scale-110">
                <MapPin
                  size={30}
                  aria-hidden="true"
                  className="text-[#FACC15] transition-colors duration-300 group-hover:text-[#071426]"
                />
              </div>

              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#FACC15] mb-4">
                <Navigation size={14} aria-hidden="true" />
                São José dos Campos - SP
              </div>

              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                Atendimento em toda São José dos Campos
              </h3>

              <p className="text-[#CBD5E1] leading-relaxed mb-8 max-w-xl mx-auto">
                Precisa de um eletricista residencial em São José dos Campos?
                A Jean Lucas Eletricista realiza instalações, manutenção
                e reparos elétricos em casas e apartamentos por toda a cidade.
                Entre em contato, explique sua necessidade e solicite
                um orçamento antes de iniciar o serviço.
              </p>

              {/* Botão original preservado */}
              <WhatsAppButton
                variant="cta"
                text="Solicitar orçamento pelo WhatsApp"
              />

              {/* Rodapé do card */}
              <div className="border-t border-[#1E3A5F] mt-8 pt-5 flex items-center justify-center gap-2">
                <MapPin
                  size={16}
                  aria-hidden="true"
                  className="text-[#FACC15]"
                />

                <p className="text-sm text-[#CBD5E1]">
                  Atendimento residencial em São José dos Campos - SP
                </p>

                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="text-[#FACC15]"
                />
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default ServiceArea
