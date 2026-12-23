
'use client'

import {
  Zap,
  Clock,
  CheckCircle,
  Shield,
  Wrench,
  ArrowUpRight,
} from 'lucide-react'

const Differentials = () => {
  const differentials = [
    {
      icon: Clock,
      title: 'Atendimento Ágil',
      description:
        'Entre em contato, explique sua necessidade e combine o atendimento de elétrica residencial em São José dos Campos.',
    },
    {
      icon: Zap,
      title: 'Orçamento Transparente',
      description:
        'Receba informações claras sobre o serviço e o orçamento antes de iniciar qualquer instalação, manutenção ou reparo elétrico.',
    },
    {
      icon: Wrench,
      title: 'Instalações e Reparos',
      description:
        'Serviços de eletricista residencial para instalações, manutenção e reparos elétricos em casas e apartamentos.',
    },
    {
      icon: CheckCircle,
      title: 'Atendimento Residencial',
      description:
        'Atuação em elétrica residencial, incluindo tomadas, chuveiros, disjuntores, iluminação, ventiladores e fiação.',
    },
    {
      icon: Shield,
      title: 'Segurança e Qualidade',
      description:
        'Atenção às condições da instalação elétrica e aos cuidados necessários para realizar cada serviço com segurança.',
    },
  ]

  return (
    <section
      id="diferenciais"
      className="relative overflow-hidden py-16 md:py-24 bg-[#071426]"
    >
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 w-72 h-72 rounded-full bg-[#FACC15]/[0.03] blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#1E3A5F]/25 blur-3xl"
      />

      <div className="container relative z-10 mx-auto px-4">

        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-5 rounded-full border border-[#1E3A5F] bg-[#102A46]">
            <span className="w-2 h-2 rounded-full bg-[#FACC15] animate-pulse" />

            <span className="text-xs font-semibold tracking-widest uppercase text-[#FACC15]">
              Por que contratar?
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Por que escolher Jean Lucas Eletricista?
          </h2>

          <p className="text-lg text-[#CBD5E1] max-w-2xl mx-auto">
            Eletricista residencial em São José dos Campos, com serviços
            de instalação, manutenção e reparos elétricos, orçamento
            transparente e atenção à segurança.
          </p>
        </div>

        {/* Cards de diferenciais */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {differentials.map((diff) => {
            const Icon = diff.icon

            return (
              <div
                key={diff.title}
                className="
                  group relative overflow-hidden
                  p-7 md:p-8
                  bg-[#102A46]
                  border border-[#1E3A5F]
                  rounded-2xl
                  text-center
                  transition-all duration-300 ease-out
                  hover:-translate-y-2
                  hover:border-[#FACC15]
                  hover:shadow-[0_12px_35px_rgba(250,204,21,0.09)]
                "
              >
                {/* Linha luminosa superior */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#FACC15] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />

                {/* Ícone */}
                <div className="relative w-16 h-16 bg-[#FACC15]/10 border border-[#FACC15]/20 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-all duration-300 group-hover:bg-[#FACC15] group-hover:border-[#FACC15] group-hover:scale-110 group-hover:rotate-3">
                  <Icon
                    size={30}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="text-[#FACC15] group-hover:text-[#071426] transition-colors duration-300"
                  />
                </div>

                {/* Título */}
                <h3 className="text-lg font-semibold text-white mb-3 transition-colors duration-300 group-hover:text-[#FACC15]">
                  {diff.title}
                </h3>

                {/* Descrição */}
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {diff.description}
                </p>

                {/* Indicador decorativo */}
                <div className="mt-5 flex justify-center">
                  <div className="w-8 h-[2px] rounded-full bg-[#FACC15]/40 transition-all duration-300 group-hover:w-16 group-hover:bg-[#FACC15]" />
                </div>

                {/* Ícone de interação */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight
                    size={17}
                    className="text-[#FACC15]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Differentials
