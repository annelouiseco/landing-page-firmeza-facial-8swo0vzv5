import { MessageCircle, ShieldCheck } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/constants'

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200/80 bg-stone-50/90 backdrop-blur-md transition-all">
      {/* Barra superior de anúncio estilo LIFTZI */}
      <div className="bg-stone-900 text-stone-100 py-1.5 px-4 text-xs font-medium tracking-wide">
        <div className="container mx-auto flex items-center justify-between text-[11px] sm:text-xs">
          <span className="flex items-center gap-1.5 truncate">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Condição exclusiva para o primeiro ritual LIFTZI de Firmeza
          </span>
          <span className="hidden md:inline-flex items-center gap-2 text-stone-300">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Garantia Incondicional de 30 Dias
          </span>
        </div>
      </div>

      <nav
        aria-label="Navegação principal"
        className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6"
      >
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="text-2xl sm:text-3xl font-black tracking-tighter text-stone-900 group-hover:text-stone-700 transition-colors">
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
          <a href="#diagnostico" className="hover:text-stone-900 transition-colors text-amber-800">
            Diagnóstico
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
    </header>
  )
}
