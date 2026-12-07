import { Star, CheckCircle, ShieldCheck, Quote } from 'lucide-react'
import fotoMarta from '@/assets/marta-b-a1278.png'
import fotoRafaela from '@/assets/rafaela-a4dfe.png'
import printSandra from '@/assets/sandra-ribeiro-d6971.png'
import printThaiany from '@/assets/thaiany-felicio-e1110.png'

const CITACAO = {
  texto:
    'A flacidez após os 40 e a flacidez pós-emagrecimento têm origem parecida: perda de ancoragem. O segredo não é esticar com química agressiva e invasiva, mas devolver a capacidade de sustentação tecidual com ativos biomiméticos.',
  autoria: 'Anne Baseggio, farmacêutica LIFTZI',
}

// `foto` é o print do WhatsApp da depoente; o avatar mostra só a foto de perfil recortada do print.
const DEPOIMENTOS: Array<{
  iniciais: string
  nome: string
  detalhe: string
  avatarClasses: string
  foto?: string
  /** Print de WhatsApp enviado pela própria depoente — exibido como prova visual do relato. */
  print?: string
  texto: string
}> = [
  {
    iniciais: 'MB',
    nome: 'Marta B.',
    detalhe: 'Fase Consolidação · uso há 45 dias',
    avatarClasses: 'bg-emerald-100 text-emerald-800',
    foto: fotoMarta,
    texto:
      '"Depois que perdi 12kg, fiquei muito incomodada com a papada e a bochecha \'caída\'. O stick virou meu vício de manhã e de noite. O contorno voltou a ficar desenhado, parece mágica mas é pura consistência!"',
  },
  {
    iniciais: 'RF',
    nome: 'Rafaela F.',
    detalhe: 'Fase Alerta · uso há 60 dias',
    avatarClasses: 'bg-amber-100 text-amber-800',
    foto: fotoRafaela,
    texto:
      '"Estava quase marcando bioestimulador de colágeno injetável porque morria de medo de agulha. Decidi dar uma chance ao kit 2 sticks da Liftzi. Minha dermatologista elogiou a densidade da minha pele no retorno."',
  },
  {
    iniciais: 'TF',
    nome: 'Thaiany Felicio',
    detalhe: 'Fase Prevenção · uso há 30 dias',
    avatarClasses: 'bg-stone-100 text-stone-800',
    print: printThaiany,
    texto:
      '"O liftzi me salvou. Porque eu emagreci e o bigode chinês e o contorno estava caído, meu corpo está mais jovem e eu tenho mais disposição, mas meu rosto tinha envelhecido. Comprei o kit com 3, estou começando a usar o segundo. Quero agradecer vocês"',
  },
  {
    iniciais: 'SR',
    nome: 'Sandra Ribeiro',
    detalhe: 'Fase Transformação · uso há 90 dias',
    avatarClasses: 'bg-rose-100 text-rose-800',
    print: printSandra,
    texto: '"Estou amando o meu produto. ❤️🎉"',
  },
]

export function ResultadosEstudos() {
  return (
    <section id="resultados" className="py-16 md:py-24 bg-white border-b border-stone-200/80">
      <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-800 uppercase tracking-wider">
            Eficácia Comprovada
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-stone-900">
            Apoiado por avaliação clínica e percepção real de firmeza
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Resultados de percepção após 30 dias de uso contínuo, duas vezes ao dia, com avaliação
            de firmeza, elasticidade e contorno.
          </p>
        </div>

        {/* Números da avaliação clínica */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-14">
          <div className="rounded-2xl border border-stone-200 bg-stone-50/60 p-5 text-center">
            <span className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight">
              90%
            </span>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-stone-700">
              Pele mais firme e tonificada
            </p>
            <span className="mt-2 inline-block text-[10px] text-stone-400">depois de 30 dias</span>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-stone-50/60 p-5 text-center">
            <span className="text-3xl sm:text-4xl font-black text-emerald-700 tracking-tight">
              90%
            </span>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-stone-700">
              Melhor definição do contorno
            </p>
            <span className="mt-2 inline-block text-[10px] text-stone-400">
              linha de contorno nítida
            </span>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-stone-50/60 p-5 text-center">
            <span className="text-3xl sm:text-4xl font-black text-amber-600 tracking-tight">
              90%
            </span>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-stone-700">
              Sensação imediata de efeito tensor
            </p>
            <span className="mt-2 inline-block text-[10px] text-stone-400">
              ao deslizar o stick
            </span>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-stone-50/60 p-5 text-center">
            <span className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight">
              100%
            </span>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-stone-700">
              Aparência de pele descansada e nutrida
            </p>
            <span className="mt-2 inline-block text-[10px] text-stone-400">
              sem oleosidade residual
            </span>
          </div>
        </div>

        {/* Citação da farmacêutica */}
        <figure className="mb-14 rounded-2xl border border-stone-200 bg-stone-50/60 p-6 sm:p-10 text-center max-w-3xl mx-auto">
          <Quote className="h-8 w-8 mx-auto text-amber-500 mb-4" aria-hidden="true" />
          <blockquote className="text-base sm:text-lg text-stone-800 leading-relaxed font-medium italic">
            “{CITACAO.texto}”
          </blockquote>
          <figcaption className="mt-4 text-xs sm:text-sm font-bold text-stone-500 uppercase tracking-wider">
            — {CITACAO.autoria}
          </figcaption>
        </figure>

        {/* Depoimentos reais em estilo WhatsApp */}
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-lg font-bold text-stone-900">
              O que dizem as mulheres que já transformaram a firmeza do rosto
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Relatos reais de quem incluiu o ritual LIFTZI no dia a dia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEPOIMENTOS.map((d) => (
              <div
                key={d.nome}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {d.foto ? (
                      // Recorte da foto de perfil no topo do print de WhatsApp (zoom e posição ajustáveis)
                      <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded-full bg-stone-100">
                        <img
                          src={d.foto}
                          alt={`Foto de perfil de ${d.nome}`}
                          className="absolute max-w-none"
                          style={{ width: '1060%', left: '-79%', top: '-13%' }}
                        />
                      </div>
                    ) : (
                      <div
                        className={`h-8 w-8 rounded-full font-bold text-xs flex items-center justify-center ${d.avatarClasses}`}
                      >
                        {d.iniciais}
                      </div>
                    )}
                    <div>
                      <p className="text-xs font-bold text-stone-900">{d.nome}</p>
                      <p className="text-[10px] text-stone-400">{d.detalhe}</p>
                    </div>
                  </div>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                {d.print ? (
                  // Prova visual: print de WhatsApp enviado pela depoente
                  <img
                    src={d.print}
                    alt={`Print da conversa de WhatsApp de ${d.nome}`}
                    width={460}
                    height={300}
                    loading="lazy"
                    className="w-full rounded-lg border border-stone-200 bg-stone-50 object-contain"
                  />
                ) : (
                  <p className="text-xs text-stone-600 leading-relaxed italic">{d.texto}</p>
                )}
                <div className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Compra verificada
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Faixa de garantia */}
        <div className="mt-12 rounded-2xl bg-stone-900 text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                Garantia Blindada de 30 Dias
              </h4>
              <p className="text-xs sm:text-sm text-stone-300">
                Se você usar conforme recomendado e não notar sua pele visivelmente mais firme,
                devolvemos 100% do seu valor. O risco é todo nosso.
              </p>
            </div>
          </div>
          <a
            href="#kits"
            className="flex-shrink-0 rounded-full bg-white px-6 py-3 text-xs sm:text-sm font-bold text-stone-900 hover:bg-stone-100 active:scale-95 transition-all"
          >
            Escolher meu Kit
          </a>
        </div>
      </div>
    </section>
  )
}
