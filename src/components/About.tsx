
'use client'

import {
  CheckCircle,
  ShieldCheck,
  Home,
  Zap,
  ArrowUpRight,
} from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'

const About = () => {
  const highlights = [
    'Instalações elétricas residenciais',
    'Manutenção e reparos elétricos',
    'Orçamento antes de iniciar o serviço',
    'Atendimento em toda São José dos Campos',
  ]

  return (
    <section
      id="sobre"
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
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Conteúdo */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full border border-[#1E3A5F] bg-[#102A46]">
              <Home
                size={17}
                aria-hidden="true"
                className="text-[#FACC15]"
              />

              <span className="text-xs font-semibold tracking-widest uppercase text-[#FACC15]">
                Jean Lucas Eletricista
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Eletricista Residencial em São José dos Campos
            </h2>

            <p className="text-lg text-[#CBD5E1] leading-relaxed mb-6">
              A Jean Lucas Eletricista oferece serviços de elétrica
              residencial em São José dos Campos - SP. Realizamos
              instalações, manutenção e reparos elétricos em casas
              e apartamentos, atendendo desde pequenos ajustes até
              problemas que exigem uma avaliação da instalação elétrica.
            </p>

            <p className="text-[#CBD5E1] leading-relaxed mb-8">
              Nosso atendimento começa com a compreensão da sua
              necessidade. Antes de iniciar o serviço, você recebe
              informações claras sobre a solução indicada e o
              orçamento, para avaliar e decidir com tranquilidade.
            </p>

            {/* Diferenciais */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="group flex items-start gap-3 p-3 rounded-xl border border-transparent hover:border-[#1E3A5F] hover:bg-[#102A46] transition-all duration-300"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <CheckCircle
                      size={20}
                      aria-hidden="true"
                      className="text-[#FACC15] transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <span className="text-sm text-[#CBD5E1] group-hover:text-white transition-colors duration-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Botão original preservado */}
            <WhatsAppButton
              variant="cta"
              text="Solicitar orçamento"
            />
          </div>

          {/* Card de confiança */}
          <div className="relative">
            <div className="relative overflow-hidden bg-[#102A46] border border-[#1E3A5F] rounded-2xl p-8 md:p-10 text-white shadow-[0_15px_50px_rgba(0,0,0,0.20)] transition-all duration-300 hover:border-[#FACC15]/60">

              {/* Brilho decorativo */}
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#FACC15]/[0.05] blur-3xl"
              />

              <div className="relative z-10">
                {/* Ícone */}
                <div className="w-16 h-16 bg-[#FACC15]/10 border border-[#FACC15]/30 rounded-2xl flex items-center justify-center mb-7 transition-all duration-300 hover:bg-[#FACC15] group">
                  <ShieldCheck
                    size={32}
                    aria-hidden="true"
                    className="text-[#FACC15] transition-colors duration-300"
                  />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-white">
                  Segurança em primeiro lugar
                </h3>

                <p className="text-[#CBD5E1] leading-relaxed mb-8">
                  Uma instalação elétrica precisa de avaliação e
                  cuidados adequados. Por isso, cada serviço é
                  analisado de acordo com as condições da instalação
                  e as necessidades do imóvel, priorizando uma
                  execução organizada e segura.
                </p>

                {/* Chamada para ação */}
                <div className="border-t border-[#1E3A5F] pt-6">
                  <p className="text-sm text-[#CBD5E1] mb-2">
                    Precisa de um eletricista residencial?
                  </p>

                  <div className="flex items-center justify-between gap-3">
                    <p className="text-[#FACC15] font-semibold">
                      Solicite seu orçamento pelo WhatsApp.
                    </p>

                    <ArrowUpRight
                      size={22}
                      aria-hidden="true"
                      className="flex-shrink-0 text-[#FACC15]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Elemento decorativo */}
            <div
              aria-hidden="true"
              className="absolute -bottom-5 -right-5 w-28 h-28 border border-[#FACC15]/20 rounded-2xl -z-10"
            />

            <div
              aria-hidden="true"
              className="absolute -top-4 -left-4 w-16 h-16 border border-[#1E3A5F] rounded-xl -z-10"
            />
          </div>

        </div>
      </div>
    </section>
  )
}

export default About
