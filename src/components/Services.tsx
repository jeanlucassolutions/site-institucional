
'use client'

import Image from 'next/image'
import {
  Zap,
  Lightbulb,
  Wind,
  Wrench,
  ShieldAlert,
  Box,
} from 'lucide-react'
import WhatsAppButton from './WhatsAppButton'

const Services = () => {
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

  return (
    <section
      id="servicos"
      className="py-16 md:py-24 bg-[#071426]"
    >
      <div className="container mx-auto px-4">

        {/* Cabeçalho */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#FFFFFF] mb-4">
            Serviços de Elétrica Residencial em São José dos Campos
          </h2>

          <p className="text-lg text-[#CBD5E1] max-w-2xl mx-auto">
            Eletricista residencial para instalações, troca de componentes,
            manutenção e reparos elétricos em toda São José dos Campos - SP.
          </p>
        </div>

        {/* Grid de serviços */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <div
                key={service.image}
                className="group overflow-hidden bg-[#102A46] border border-[#1E3A5F] rounded-xl hover:shadow-[0_0_25px_rgba(250,204,21,0.10)] transition-all duration-300 hover:border-[#FACC15]"
              >

                {/* Imagem */}
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={`${service.title} residencial em São José dos Campos`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/50 via-transparent to-transparent" />
                </div>

                {/* Conteúdo */}
                <div className="p-6">

                  {/* Ícone */}
                  <div className="w-10 h-10 bg-[#FACC15]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#FACC15] transition-all duration-300">
                    <Icon
                      size={20}
                      className="text-[#FACC15] group-hover:text-[#071426] transition-colors duration-300"
                    />
                  </div>

                  {/* Título */}
                  <h3 className="text-lg font-semibold text-[#FFFFFF] mb-2">
                    {service.title}
                  </h3>

                  {/* Descrição */}
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {service.description}
                  </p>

                </div>
              </div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <WhatsAppButton
            variant="cta"
            text="Solicitar orçamento"
          />

          <p className="text-sm text-[#CBD5E1] mt-4">
            Precisa de um eletricista residencial em São José dos Campos?
          </p>
        </div>

      </div>
    </section>
  )
}

export default Services
