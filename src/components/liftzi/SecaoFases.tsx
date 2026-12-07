import { Check, Info } from 'lucide-react'
import fotoPrevencao from '@/assets/25-0aab0.png'
import fotoAlerta from '@/assets/35-2fdf5.png'
import fotoConsolidacao from '@/assets/45-b06e8.png'
import fotoTransformacao from '@/assets/55-5e44b.png'

interface FaseInfo {
  id: string
  numero: string
  nome: string
  subtitulo: string
  diagnostico: string
  indicadores: string[]
  acaoRecomendada: string
  tempoEstimado: string
  foto?: string
  fotoPlaceholderDesc: string
  avatarSeed: number
}

const FASES: FaseInfo[] = [
  {
    id: 'prevencao',
    numero: '01',
    nome: 'Fase Prevenção',
    subtitulo: 'Primeiros sinais de perda de elasticidade e tônus',
    diagnostico:
      'Pele ainda preserva o contorno, mas perde o viço no fim do dia e as linhas de expressão começam a demorar para sumir.',
    indicadores: [
      'Leve perda de viço e elasticidade ao toque',
      'Contorno da mandíbula ainda definido, mas com início de afrouxamento',
      'Maquiagem começa a craquelar na região do bigode chinês',
      'Ideal para quem iniciou dieta recente ou tem 35 a 45 anos',
    ],
    acaoRecomendada:
      '1 aplicação diária pela manhã para blindar o colágeno e manter a tração dérmica ativa.',
    tempoEstimado: 'Efeito tensor imediato + proteção de longo prazo',
    foto: fotoPrevencao,
    fotoPlaceholderDesc:
      'Pele com contorno preservado, tônus levemente reduzido — foco em prevenção ativa',
    avatarSeed: 142,
  },
  {
    id: 'alerta',
    numero: '02',
    nome: 'Fase Alerta',
    subtitulo: 'Flacidez perceptível na mandíbula e bochechas',
    diagnostico:
      'O contorno facial perde nitidez nas fotos e selfies. O "bigode chinês" e as linhas de marionete começam a marcar mesmo em repouso.',
    indicadores: [
      'Bochechas parecem descer levemente ao se olhar no espelho',
      'Perda visível da linha reta da mandíbula (início do jowl)',
      'Sensação de que o rosto parece cansado mesmo após boa noite de sono',
      'Perda de 5kg a 10kg ou faixa dos 42 aos 50 anos',
    ],
    acaoRecomendada:
      'Uso 2x ao dia (manhã e noite). Movimentos ascendentes com o stick para reposicionamento visual.',
    tempoEstimado: 'Mudança visível de definição entre 14 e 21 dias',
    foto: fotoAlerta,
    fotoPlaceholderDesc: 'Fase Alerta (Referência Foto 2): Flacidez moderada no contorno e maçãs',
    avatarSeed: 218,
  },
  {
    id: 'consolidacao',
    numero: '03',
    nome: 'Fase Consolidação',
    subtitulo: 'Flacidez estabelecida com perda clara de volume dérmico',
    diagnostico:
      'Pele com sobra tecidual visível, especialmente na transição entre rosto, pescoço e colo. Firmeza tecidual significativamente reduzida.',
    indicadores: [
      'Papada e flacidez sob o queixo sem tônus',
      'Pele do pescoço apresentando linhas horizontais e dobras finas',
      'Sensação nítida de que o rosto "desmoronou" após emagrecimento rápido',
      'Perda acima de 10kg ou mulheres 48+ em climatério/menopausa',
    ],
    acaoRecomendada:
      'Tratamento intensivo: 2x ao dia no rosto, pescoço e colo. Kit de 2 a 3 unidades.',
    tempoEstimado: 'Reestruturação dérmica perceptível com 30 a 60 dias de uso',
    foto: fotoConsolidacao,
    fotoPlaceholderDesc:
      'Fase Consolidação (Referência Foto 4): Perda de sustentação em mandíbula, queixo e pescoço',
    avatarSeed: 365,
  },
  {
    id: 'transformacao',
    numero: '04',
    nome: 'Fase Transformação',
    subtitulo: 'Regeneração profunda e efeito lifting restaurador',
    diagnostico:
      'Estágio avançado de flacidez onde cremes comuns não têm nenhum efeito. Requer estímulo biomimético contínuo de colágeno e efeito tensor mecânico.',
    indicadores: [
      'Flacidez acentuada no terço inferior da face',
      'Pele fina, com perda marcante de elastina e sustentação',
      'Necessidade de remodelar o contorno sem recorrer a cirurgias invasivas',
      'Casos de grande emagrecimento (15kg+) ou peles maduras 55+',
    ],
    acaoRecomendada:
      'Ritual contínuo manhã e noite. Aplicação firme em stick com drenagem linfática associada.',
    tempoEstimado: 'Transformação cumulativa a partir de 30 a 90 dias',
    foto: fotoTransformacao,
    fotoPlaceholderDesc:
      'Fase Transformação (Referência Foto 3): Recuperação visível de firmeza e reposicionamento',
    avatarSeed: 492,
  },
]

export function SecaoFases() {
  return (
    <section id="fases" className="py-16 md:py-24 bg-stone-50 border-b border-stone-200/80">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Cabeçalho Editorial */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-200/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-stone-700">
            Diagnóstico Editorial LIFTZI
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-stone-900 leading-tight">
            As 4 Fases da Flacidez Facial: Em qual delas está o seu rosto hoje?
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            A perda de firmeza não acontece da noite para o dia. Identificar a fase exata da sua
            pele é o primeiro passo para aplicar a dosagem e o ritual corretos, revertendo a
            sensação de pele solta com precisão científica.
          </p>
        </div>

        {/* Vídeo da Renata (YouTube Shorts) */}
        <div className="mb-14 max-w-3xl mx-auto">
          <h3 className="text-lg sm:text-xl font-bold text-stone-900 text-center mb-4">
            Vídeo da Renata: o ritual de firmeza na prática
          </h3>
          <div className="relative w-full overflow-hidden rounded-2xl border border-stone-200 bg-stone-900 shadow-xl aspect-video">
            <iframe
              src="https://www.youtube.com/embed/dnMaeXlg9zo"
              title="Vídeo da Renata — ritual de firmeza LIFTZI"
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>

        {/* Grade comparativa das 4 Fases */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FASES.map((fase) => (
            <div
              key={fase.id}
              className="group relative flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm hover:shadow-md hover:border-amber-400/60 transition-all"
            >
              <div className="space-y-4">
                {/* Imagem de Referência Fotográfica de Antes / Depois */}
                <div className="space-y-2">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone-100 border border-stone-200/70">
                    <img
                      src={
                        fase.foto ??
                        `https://img.usecurling.com/ppl/medium?gender=female&seed=${fase.avatarSeed}`
                      }
                      alt={`Referência da ${fase.nome} - perfil facial`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      width={400}
                      height={300}
                      loading="lazy"
                    />
                    <div className="absolute top-2 left-2 rounded-md bg-stone-900/80 backdrop-blur-sm px-2 py-0.5 text-[11px] font-bold tracking-wider text-amber-300">
                      FASE {fase.numero}
                    </div>
                  </div>
                  <p className="text-[10px] text-stone-500 leading-snug">
                    {fase.fotoPlaceholderDesc}
                  </p>
                </div>

                {/* Título e Subtítulo */}
                <div>
                  <h3 className="text-lg font-bold text-stone-900 flex items-center justify-between">
                    <span>{fase.nome}</span>
                  </h3>
                  <p className="text-xs font-medium text-amber-800 mt-0.5">{fase.subtitulo}</p>
                </div>

                {/* Diagnóstico Clínico */}
                <p className="text-xs text-stone-600 leading-relaxed bg-stone-50 p-3 rounded-lg border border-stone-100">
                  {fase.diagnostico}
                </p>

                {/* Sinais Observáveis */}
                <div className="space-y-1.5 pt-1">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                    Sinais observáveis:
                  </p>
                  <ul className="space-y-1 text-xs text-stone-700">
                    {fase.indicadores.map((ind, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">{ind}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Ação LIFTZI Recomendada */}
              <div className="mt-5 pt-4 border-t border-stone-100 space-y-3">
                <div className="text-[11px] text-stone-600">
                  <span className="font-semibold text-stone-900 block mb-0.5">
                    Ritual LIFTZI indicado:
                  </span>
                  {fase.acaoRecomendada}
                </div>

                <div className="rounded-lg bg-emerald-50 border border-emerald-200/80 p-2 text-center">
                  <span className="text-[11px] font-semibold text-emerald-900">
                    ⏱ {fase.tempoEstimado}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Box explicativo de transição de fase */}
        <div className="mt-8 rounded-xl bg-amber-50/70 border border-amber-200/80 p-4 sm:p-5 text-center max-w-2xl mx-auto flex items-center justify-center gap-3">
          <Info className="h-5 w-5 text-amber-700 flex-shrink-0" />
          <p className="text-xs sm:text-sm text-amber-900 text-left">
            <strong className="font-semibold">Importante:</strong> Muitas mulheres transitam da fase
            Alerta para a Consolidação rapidamente se não intervirem com o ritual correto. Quanto
            mais cedo o ritual começar, mais rápida é a resposta de firmeza.
          </p>
        </div>
      </div>
    </section>
  )
}
