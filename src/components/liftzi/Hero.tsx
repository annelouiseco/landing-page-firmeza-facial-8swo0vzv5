import { ArrowRight, Sparkles, CheckCircle2, MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/constants'
import { VideoPlaceholder } from './VideoPlaceholder'

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-b from-stone-100 via-stone-50 to-white pt-10 pb-16 md:pt-16 md:pb-24 border-b border-stone-200/60"
    >
      {/* Elementos decorativos sutis de fundo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-200/20 via-transparent to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Coluna de Copy Principal (sem 40+ na capa) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Selo GLP-1 Friendly e Firmeza */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-300/80 px-3 py-1 text-xs font-semibold text-emerald-800 shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                GLP-1 Friendly
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-200/70 border border-stone-300/80 px-3 py-1 text-xs font-medium text-stone-700">
                Efeito Tensor Imediato + Cuidado Progressivo
              </span>
            </div>

            {/* Frase de impacto focada exclusivamente em firmeza facial */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold tracking-tight text-stone-900 leading-[1.12]">
              Recupere a firmeza e a sustentação do seu rosto com o poder tensor LIFTZI.
            </h1>

            {/* Subcopy persuasiva de desejo imediato */}
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl">
              Quando a pele perde a densidade e o contorno mandibular começa a ceder, um creme
              hidratante comum não é suficiente. O ritual{' '}
              <strong className="text-stone-900 font-semibold">LIFTZI Firmeza</strong> combina
              efeito lifting imediato com regeneração celular profunda — sem agulhas, sem dor e sem
              sair de casa.
            </p>

            {/* Bullets de credibilidade e diferenciais */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-stone-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                <span>Efeito tensor perceptível desde o primeiro uso</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                <span>Hormone-safe e 100% hipoalergênico</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                <span>Estímulo bioidêntico de colágeno e elastina</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                <span>Textura leve, toque aveludado e não oleoso</span>
              </div>
            </div>

            {/* CTAs principais */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#kits"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-stone-900 px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-lg shadow-stone-900/20 hover:bg-stone-800 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-900"
              >
                <span>Quero meu ritual de firmeza</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={getWhatsAppUrl(
                  'Olá! Quero atendimento personalizado sobre o ritual de firmeza LIFTZI.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Comprar pelo WhatsApp</span>
              </a>
            </div>

            {/* Faixa de urgência / garantia */}
            <p className="text-xs text-stone-500 flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
              Experimente com 30 dias de garantia incondicional ou seu investimento de volta.
            </p>
          </div>

          {/* Coluna Visual: Card e Espaço para Vídeo */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Espaço pronto para vídeo principal na capa */}
              <VideoPlaceholder
                title="Ritual de Aplicação & Efeito Tensor"
                subtitle="Veja como a fórmula atua na matriz de sustentação facial"
                aspectRatio="video"
              />

              {/* Card de destaque sobre o Stick */}
              <div className="mt-4 rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Atuação Biológica
                    </p>
                    <p className="text-sm font-bold text-stone-800">Dupla Sustentação Celular</p>
                  </div>
                  <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                    Ação Diária
                  </span>
                </div>
                <p className="mt-2 text-xs text-stone-600 leading-relaxed">
                  Age de fora para dentro criando uma microrede elástica imediata, enquanto ativos
                  fitopeptídeos reativam a produção orgânica de firmeza celular.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
