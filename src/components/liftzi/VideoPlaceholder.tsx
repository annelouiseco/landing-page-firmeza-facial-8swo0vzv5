import { Play } from 'lucide-react'

interface VideoPlaceholderProps {
  title?: string
  subtitle?: string
  aspectRatio?: 'video' | 'portrait' | 'square'
  className?: string
}

export function VideoPlaceholder({
  title = 'Espaço reservado para vídeo explicativo',
  subtitle = 'Demonstração de aplicação e efeito tensor imediato',
  aspectRatio = 'video',
  className = '',
}: VideoPlaceholderProps) {
  const aspectClass =
    aspectRatio === 'portrait'
      ? 'aspect-[9/16] max-w-xs'
      : aspectRatio === 'square'
        ? 'aspect-square'
        : 'aspect-video'

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-stone-200 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white shadow-xl ${aspectClass} ${className} flex flex-col items-center justify-center p-6 text-center group`}
      aria-label={`${title} - vídeo em breve`}
    >
      {/* Glow e texturas de fundo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Botão Play estilizado */}
      <div className="relative z-10 mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white shadow-2xl transition-transform duration-300 group-hover:scale-105">
        <Play className="h-7 w-7 fill-white translate-x-0.5 text-white" aria-hidden="true" />
      </div>

      <div className="relative z-10 max-w-sm space-y-1">
        <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold">
          Vídeo Oficial
        </p>
        <p className="text-base font-medium text-stone-100">{title}</p>
        <p className="text-xs text-stone-400">{subtitle}</p>
      </div>

      <div className="absolute bottom-3 right-3 text-[10px] text-stone-500 font-mono tracking-wider">
        EM BREVE · 4K
      </div>
    </div>
  )
}
