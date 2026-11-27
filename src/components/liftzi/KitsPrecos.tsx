import { Check, MessageCircle, Sparkles, Truck, ShieldCheck } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/constants'

interface KitOption {
  id: string
  titulo: string
  destaque?: string
  sticks: number
  duracao: string
  dePreco: string
  porPreco: string
  parcelas: string
  precoPorUnidade: string
  economia?: string
  recomendadoFase: string
  isPopular?: boolean
  mensagemWhatsApp: string
}

const KITS: KitOption[] = [
  {
    id: 'kit-1',
    titulo: 'Kit Essencial (1 Stick)',
    sticks: 1,
    duracao: '30 dias de tratamento',
    dePreco: 'R$ 299,90',
    porPreco: 'R$ 197,00',
    parcelas: '5x de R$ 39,40 sem juros',
    precoPorUnidade: 'R$ 197,00 / unidade',
    recomendadoFase: 'Ideal para Fase 1 (Prevenção) ou para conhecer a fórmula',
    mensagemWhatsApp:
      'Olá! Gostaria de pedir o Kit Essencial de 1 Stick LIFTZI Firmeza por R$ 197,00 à vista ou 5x sem juros.',
  },
  {
    id: 'kit-2',
    titulo: 'Kit Duplo (2 Sticks)',
    destaque: 'Mais Pedido · Campeão de Resultados',
    isPopular: true,
    sticks: 2,
    duracao: '60 dias de tratamento contínuo',
    dePreco: 'R$ 599,80',
    porPreco: 'R$ 334,00',
    parcelas: '5x de R$ 66,80 sem juros',
    precoPorUnidade: 'R$ 167,00 / unidade',
    economia: 'Economia de R$ 60,00',
    recomendadoFase: 'Ideal para Fases 2 e 3 (Alerta e Consolidação)',
    mensagemWhatsApp:
      'Olá! Gostaria de pedir o Kit 2 Sticks LIFTZI Firmeza (Mais Pedido) por R$ 334,00 com Frete Grátis.',
  },
  {
    id: 'kit-3',
    titulo: 'Kit Transformação (3 Sticks)',
    destaque: 'Melhor Custo-Benefício',
    sticks: 3,
    duracao: '90 dias de reestruturação profunda',
    dePreco: 'R$ 899,70',
    porPreco: 'R$ 450,00',
    parcelas: '5x de R$ 90,00 sem juros',
    precoPorUnidade: 'R$ 150,00 / unidade',
    economia: 'Economia de R$ 141,00',
    recomendadoFase: 'Essencial para Fases 3 e 4 (Consolidação e Transformação)',
    mensagemWhatsApp:
      'Olá! Gostaria de pedir o Kit 3 Sticks LIFTZI Firmeza (Melhor Custo-Benefício) por R$ 450,00 com Frete Grátis.',
  },
]

export function KitsPrecos() {
  return (
    <section id="kits" className="py-16 md:py-24 bg-stone-100/70 border-b border-stone-200/80">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-200 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-stone-800">
            Ofertas Especiais
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-stone-900 leading-snug">
            Escolha o ritual de firmeza que acompanha a sua fase
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Cada stick rende 30 dias de aplicação completa (manhã e noite). Garanta condições
            especiais direto pelo WhatsApp com suporte individual.
          </p>
        </div>

        {/* Grade de Kits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {KITS.map((kit) => (
            <div
              key={kit.id}
              className={`relative rounded-3xl bg-white p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 ${
                kit.isPopular
                  ? 'border-2 border-stone-900 shadow-xl scale-[1.02] ring-4 ring-stone-900/5'
                  : 'border border-stone-200/90 shadow-sm hover:shadow-md'
              }`}
            >
              {/* Badge de Destaque Superior */}
              {kit.destaque && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-stone-900 px-4 py-1 text-xs font-bold text-white uppercase tracking-wider shadow-md">
                  {kit.destaque}
                </div>
              )}

              <div className="space-y-5">
                {/* Cabeçalho do Kit */}
                <div className="pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-stone-400">
                      {kit.duracao}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      <Truck className="h-3 w-3" />
                      Frete Grátis
                    </span>
                  </div>
                  <h3 className="text-xl font-extrabold text-stone-900 mt-1">{kit.titulo}</h3>
                  <p className="text-xs text-stone-500 mt-1">{kit.recomendadoFase}</p>
                </div>

                {/* Preços */}
                <div className="rounded-2xl bg-stone-50 p-4 border border-stone-100 text-left">
                  <span className="text-xs text-stone-400 line-through block">
                    De {kit.dePreco}
                  </span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-xs font-medium text-stone-500">Por</span>
                    <span className="text-3xl font-black text-stone-900">{kit.porPreco}</span>
                    <span className="text-xs text-stone-500">à vista</span>
                  </div>
                  <p className="text-xs font-semibold text-emerald-700 mt-1">{kit.parcelas}</p>
                  <p className="text-[11px] text-stone-400 mt-1">{kit.precoPorUnidade}</p>
                  {kit.economia && (
                    <span className="mt-2 inline-block rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                      {kit.economia}
                    </span>
                  )}
                </div>

                {/* Benefícios Inclusos */}
                <div className="space-y-2 text-xs text-stone-700">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span>{kit.sticks}x Lift Stick Firmador Facial GLP-1 Friendly</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span>Manual digital do ritual de aplicação ascendente</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span>Garantia de satisfação de 30 dias</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span>Acompanhamento direto pelo WhatsApp</span>
                  </div>
                </div>
              </div>

              {/* Botão de Compra no WhatsApp */}
              <div className="mt-8 pt-4 border-t border-stone-100 space-y-2">
                <a
                  href={getWhatsAppUrl(kit.mensagemWhatsApp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-4 text-xs sm:text-sm font-bold shadow-md transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 ${
                    kit.isPopular
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:ring-emerald-500 shadow-emerald-600/20'
                      : 'bg-stone-900 text-white hover:bg-stone-800 focus-visible:ring-stone-900 shadow-stone-900/10'
                  }`}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Pedir no WhatsApp</span>
                </a>

                <p className="text-[10px] text-center text-stone-400">
                  Atendimento oficial e envio rápido para todo o Brasil
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Selos de Segurança sob os Kits */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-stone-500">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Compra 100% Segura e Verificada
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-4 w-4 text-amber-500" />
            Fórmula Hipoalergênica e Vegana
          </span>
          <span className="flex items-center gap-1.5">
            <Truck className="h-4 w-4 text-stone-700" />
            Frete com Rastreio Correios / Transportadora
          </span>
        </div>
      </div>
    </section>
  )
}
