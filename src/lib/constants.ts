/**
 * Configuração centralizada de canais e contatos da LIFTZI
 * Facilmente editável caso o número de atendimento mude
 */
export const LIFTZI_CONFIG = {
  brandName: 'LIFTZI',
  tagline: 'O ritual de alta precisão para a firmeza do rosto',
  whatsappNumber: '5511981050391', // formato internacional sem caracteres especiais
  whatsappDisplay: '(11) 98105-0391',
  supportEmail: 'sac@annelouisecosmeticos.com.br',
  supportHours: 'Segunda a sexta, das 9h às 12h e das 14h às 17h',
  instagram: 'https://www.instagram.com/useliftzi',
  instagramHandle: '@useliftzi',
}

/**
 * Gera URL oficial wa.me com mensagem pré-definida codificada
 */
export function getWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${LIFTZI_CONFIG.whatsappNumber}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}
