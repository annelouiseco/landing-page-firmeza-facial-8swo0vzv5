import { MessageCircle, ShieldCheck, Tag } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/constants'

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-stone-50/90 backdrop-blur-md transition-all">
      {/* Barra superior de anúncio estilo LIFTZI */}
      <div className="bg-stone-900 text-stone-100 py-1.5 px-4 text-xs font-medium tracking-wide">
        <div className="container mx-auto flex flex-col items-center justify-between text-[11px] sm:text-xs gap-0.5 sm:flex-row">
          <span className="flex items-center gap-1.5 truncate">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Condição exclusiva para o primeiro ritual LIFTZI de Firmeza
          </span>
          <span className="inline-flex items-center gap-2 text-stone-300">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Garantia de 30 Dias
          </span>
        </div>
      </div>

      {/* Linha do cupom Firmeza — destaque em cor própria, abaixo da condição exclusiva */}
      <div
        className="bg-amber-300 text-amber-950 py-1.5 px-4 text-xs font-bold tracking-wide"
        role="note"
        aria-label="Cupom FIRMEZA: 10% de desconto na primeira compra"
      >
        <div className="container mx-auto flex items-center justify-center gap-1.5 flex-wrap">
          <Tag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            CUPOM{' '}
            <span className="font-black underline decoration-amber-700/70 underline-offset-2">
              FIRMEZA
            </span>{' '}
            · 10% de desconto na primeira compra
          </span>
        </div>
      </div>

      <nav
        aria-label="Navegação principal"
        className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6"
      >
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="text-2xl sm:text-3xl tracking-tighter text-stone-900 group-hover:text-stone-700 transition-colors font-serif">
            LIFTZI
          </span>
          <span className="rounded-full bg-stone-200/70 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-stone-700 uppercase">
            Firmeza
          </span>
        </a>

        {/* Links de navegação ancorados */}
        <div className="hidden lg:flex items-center gap-6 text-xs font-semibold uppercase tracking-wider text-stone-600">
          <a href="#fases" className="hover:text-stone-900 transition-colors">
            As 4 Fases
          </a>
          <a href="#por-que-muda" className="hover:text-stone-900 transition-colors">
            Ciência da Pele
          </a>
          <a href="#resultados" className="hover:text-stone-900 transition-colors">
            Resultados
          </a>
          <a href="#kits" className="hover:text-stone-900 transition-colors">
            Kits & Preços
          </a>
        </div>

        {/* Botão de ação rápida WhatsApp */}
        <div className="flex items-center gap-3">
          <a
            href={getWhatsAppUrl(
              'Olá! Gostaria de tirar dúvidas sobre o ritual de firmeza LIFTZI.',
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Falar no</span> WhatsApp
          </a>
        </div>
      </nav>

      {/* Linha do cupom Firmeza — destaque em cor própria */}
      <div className="bg-amber-300/90 text-amber-950 py-1.5 px-4 text-xs font-bold tracking-wide text-center">
        <div className="container mx-auto flex items-center justify-center gap-1.5 flex-wrap">
          <Tag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            CUPOM{' '}
            <span className="underline decoration-amber-700/60 underline-offset-2">FIRMEZA</span>:
            10% de desconto na sua primeira compra
          </span>
        </div>
      </div>
    </header>
  )
}
