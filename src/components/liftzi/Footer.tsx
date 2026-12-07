import { ShieldCheck, MessageCircle, Mail, Instagram } from 'lucide-react'
import { LIFTZI_CONFIG, getWhatsAppUrl } from '@/lib/constants'
import logoLiftzi from '@/assets/liftzi-horizontal-010.5x-fd09d.png'

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-stone-800">
          {/* Marca e Propósito */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="relative block h-10 w-[120px] overflow-hidden">
                <img
                  src={logoLiftzi}
                  alt="LIFTZI"
                  width={300}
                  height={300}
                  className="absolute left-1/2 top-1/2 h-[300px] w-[300px] max-w-none -translate-x-1/2 -translate-y-1/2"
                />
              </span>
              <span className="rounded-full bg-stone-800 px-2 py-0.5 text-[10px] font-semibold text-amber-300 uppercase">
                Firmeza
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 leading-relaxed max-w-sm">
              Dermocosmética de alta precisão para a sustentação e firmeza do rosto. Cuidado
              prático, hormone-safe e sem agulhas.
            </p>
            <div className="flex items-center gap-2 text-xs text-stone-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span>Garantia de 30 dias · 100% Vegano e Hipoalergênico</span>
            </div>
          </div>

          {/* Links de Apoio */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Navegação Rápida
            </p>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#fases" className="hover:text-white transition-colors">
                  As 4 Fases da Firmeza
                </a>
              </li>
              <li>
                <a href="#por-que-muda" className="hover:text-white transition-colors">
                  Ciência da Pele
                </a>
              </li>
              <li>
                <a href="#resultados" className="hover:text-white transition-colors">
                  Resultados Clínicos
                </a>
              </li>
              <li>
                <a href="#kits" className="hover:text-white transition-colors">
                  Kits Promocionais
                </a>
              </li>
            </ul>
          </div>

          {/* Atendimento e Contato */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Central de Atendimento
            </p>
            <p className="text-xs text-stone-400">{LIFTZI_CONFIG.supportHours}</p>

            <div className="space-y-2 pt-2">
              <a
                href={getWhatsAppUrl('Olá! Gostaria de falar com o atendimento da LIFTZI.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-emerald-400 hover:text-emerald-300 font-medium"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp: {LIFTZI_CONFIG.whatsappDisplay}</span>
              </a>

              <div className="flex items-center gap-2 text-xs text-stone-400">
                <Mail className="h-4 w-4" />
                <span>{LIFTZI_CONFIG.supportEmail}</span>
              </div>

              <a
                href={LIFTZI_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-stone-400 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
                <span>Instagram: {LIFTZI_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Rodapé Legal */}
        <div className="pt-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <p>
            © {new Date().getFullYear()} LIFTZI · Anne Louise Cosméticos. Todos os direitos
            reservados.
          </p>
          <p className="text-stone-400">
            O Stick Firmador LIFTZI é um dermocosmético e não substitui procedimentos médicos.
          </p>
        </div>
      </div>
    </footer>
  )
}
