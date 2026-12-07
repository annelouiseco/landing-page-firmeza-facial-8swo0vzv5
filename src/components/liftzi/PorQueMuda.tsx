import { ShieldAlert, Activity, Sparkles, AlertCircle } from 'lucide-react'

export function PorQueMuda() {
  return (
    <section
      id="por-que-muda"
      className="py-16 md:py-24 bg-stone-900 text-stone-100 relative overflow-hidden"
    >
      {/* Luz ambiente sutil */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-5xl">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-800 border border-stone-700 px-3 py-1 text-xs font-semibold text-amber-300 uppercase tracking-widest">
            A Ciência da Pele
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-snug">
            Por que a firmeza do rosto muda após os 40 e durante o emagrecimento?
          </h2>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Não é falta de cuidados ou disciplina. É uma alteração fisiológica natural da
            arquitetura cutânea que exige compostos específicos, e não soluções genéricas de
            farmácia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Após os 40 anos */}
          <div className="rounded-2xl border border-stone-800 bg-stone-800/60 backdrop-blur-sm p-6 hover:border-stone-700 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-base">
                40+
              </div>
              <h3 className="text-lg font-bold text-white">Queda de 1% a 2% de colágeno ao ano</h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Após os 40, a produção endógena dos fibroblastos desacelera drasticamente. A camada
                dérmica afina, os coxins de gordura malar descem e o contorno perde sua linha
                nítida.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-stone-700/60 text-xs text-amber-200/90 font-medium flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Exige bioestimulação contínua e tópica
            </div>
          </div>

          {/* Card 2: Emagrecimento rápido / GLP-1 */}
          <div className="rounded-2xl border border-emerald-900/60 bg-gradient-to-b from-stone-800/80 to-emerald-950/20 backdrop-blur-sm p-6 hover:border-emerald-800/80 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Activity className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white">
                Efeito 'pele sobrando' pós-emagrecimento
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Ao perder 5kg, 10kg ou mais — principalmente com dieta restritiva ou análogos de
                GLP-1 —, a gordura subcutânea facial diminui mais rápido do que a capacidade
                elástica da pele de retrair.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-emerald-900/60 text-xs text-emerald-300 font-medium flex items-center gap-1.5">
              <ShieldAlert className="h-3.5 w-3.5" />
              Sensação de 'rosto derretido' ou cansado
            </div>
          </div>

          {/* Card 3: A resposta LIFTZI */}
          <div className="rounded-2xl border border-amber-900/60 bg-gradient-to-b from-stone-800/80 to-amber-950/20 backdrop-blur-sm p-6 hover:border-amber-800/80 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-10 w-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
                <AlertCircle className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Por que hidratantes normais falham?</h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                Cremes convencionais atuam apenas na superfície (hidratação). A flacidez estrutural
                precisa de tensores mecânicos externos somados a fitopeptídeos de sinalização
                profunda.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-amber-900/60 text-xs text-amber-300 font-medium flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" />
              Ação sinérgica: Liftyl™ + PDRN vegetal
            </div>
          </div>
        </div>

        {/* Citação de autoridade / farmacêutica */}
        <figure className="mt-10 rounded-xl bg-stone-800/40 border border-stone-800 p-6 text-center max-w-2xl mx-auto">
          <blockquote className="text-sm italic text-stone-300">
            “A flacidez após os 40 e a flacidez pós-emagrecimento têm origem parecida: perda de
            ancoragem. O segredo não é esticar com química agressiva e invasiva, mas devolver a
            capacidade de sustentação tecidual com ativos potentes e com eficácia cientificamente
            comprovada.”
          </blockquote>
          <figcaption className="mt-2 text-xs font-semibold text-amber-300 tracking-wider uppercase">
            — Anne Baseggio, farmacêutica LIFTZI
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
