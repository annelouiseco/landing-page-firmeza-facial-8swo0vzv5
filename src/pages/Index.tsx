import { Navbar } from '@/components/liftzi/Navbar'
import { Hero } from '@/components/liftzi/Hero'
import { PorQueMuda } from '@/components/liftzi/PorQueMuda'
import { SecaoFases } from '@/components/liftzi/SecaoFases'
import { ResultadosEstudos } from '@/components/liftzi/ResultadosEstudos'
import { KitsPrecos } from '@/components/liftzi/KitsPrecos'
import { FormularioInteressadas } from '@/components/liftzi/FormularioInteressadas'
import { FaqSection } from '@/components/liftzi/FaqSection'
import { Footer } from '@/components/liftzi/Footer'
import { WhatsAppFloatButton } from '@/components/liftzi/WhatsAppFloatButton'

export default function Index() {
  return (
    <div className="min-h-screen bg-stone-50 font-sans text-stone-900 selection:bg-amber-200 selection:text-stone-900">
      <Navbar />
      <Hero />
      <PorQueMuda />
      <SecaoFases />
      <ResultadosEstudos />
      <KitsPrecos />
      <FormularioInteressadas />
      <FaqSection />
      <Footer />
      <WhatsAppFloatButton />
    </div>
  )
}
