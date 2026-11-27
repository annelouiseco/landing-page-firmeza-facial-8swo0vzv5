import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '@/lib/constants'

export function WhatsAppFloatButton() {
  return (
    <aside aria-label="Atendimento rápido" className="fixed bottom-6 right-6 z-40">
      <a
        href={getWhatsAppUrl(
          'Olá! Gostaria de ajuda para escolher o kit de firmeza facial LIFTZI.',
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com especialista no WhatsApp"
        className="group flex items-center gap-2 rounded-full bg-emerald-600 p-3.5 sm:px-5 sm:py-3.5 text-white shadow-2xl hover:bg-emerald-700 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 hover:shadow-emerald-600/30"
      >
        <MessageCircle className="h-6 w-6 text-white" aria-hidden="true" />
        <span className="hidden sm:inline font-bold text-sm tracking-wide">
          Dúvidas no WhatsApp
        </span>
      </a>
    </aside>
  )
}
