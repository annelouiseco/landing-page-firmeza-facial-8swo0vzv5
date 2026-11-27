import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const FAQS = [
  {
    pergunta: 'O que torna o LIFTZI Firmeza diferente de um hidratante facial comum?',
    resposta:
      'Hidratantes convencionais apenas retêm água nas camadas superficiais da epiderme. O Stick LIFTZI Firmeza possui dupla sustentação: cria uma microtrama elástica imediata com o Liftyl™ Biofunctional (efeito tensor visual) e, simultaneamente, fornece fitopeptídeos de PDRN vegetal que sinalizam aos fibroblastos a retomada da produção de colágeno e elastina.',
  },
  {
    pergunta: 'Em quanto tempo começo a notar resultados na sustentação?',
    resposta:
      'O efeito tensor mecânico é sentido logo nos primeiros minutos após deslizar o stick no rosto. A melhora cumulativa da densidade dérmica e o reposicionamento do contorno mandibular tornam-se visíveis entre 14 e 30 dias de uso disciplinado, 2 vezes ao dia.',
  },
  {
    pergunta: 'O que significa o selo GLP-1 Friendly?',
    resposta:
      'Significa que a formulação foi pensada para atender às demandas biomecânicas da pele que passou por rápida perda ponderal (como no uso de análogos de GLP-1: Ozempic, Mounjaro, Wegovy, etc.). A perda acelerada de gordura facial exige reforço intensivo de ancoragem tecidual sem substâncias hormonais ou disruptores endócrinos (100% hormone-safe).',
  },
  {
    pergunta: 'O stick substitui procedimentos como botox ou bioestimuladores injetáveis?',
    resposta:
      'Não substitui procedimentos médicos em consultório. É uma alternativa cosmética de altíssima performance para quem não quer agulhas, quer manter os resultados que já conquistou ou busca um ritual diário prático e não invasivo que preserve a firmeza natural do rosto.',
  },
  {
    pergunta: 'Posso usar debaixo da maquiagem e do protetor solar?',
    resposta:
      'Com certeza! A textura é soft-touch, rápida absorção e não oleosa. Aplique de manhã logo após lavar o rosto. Aguarde 1 minuto para absorção completa e prossiga normalmente com seu protetor solar e maquiagem.',
  },
  {
    pergunta: 'Como funciona a garantia incondicional de 30 dias?',
    resposta:
      'Confiamos tanto na eficácia da formulação que oferecemos 30 dias de uso sem risco. Se você seguir o ritual recomendado e achar que sua pele não ficou mais firme, com viço e sustentação, basta nos contatar pelo WhatsApp de suporte e reembolsamos seu investimento.',
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-stone-50 border-b border-stone-200/80">
      <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
        <div className="text-center space-y-3 mb-12">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-200 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-stone-700">
            Dúvidas Frequentes
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
            Tire suas dúvidas antes de começar seu ritual
          </h2>
          <p className="text-stone-600 text-xs sm:text-sm">
            Transparência e ciência em cada detalhe do cuidado LIFTZI.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-3">
          {FAQS.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="rounded-2xl border border-stone-200 bg-white px-5 shadow-sm"
            >
              <AccordionTrigger className="text-left text-sm sm:text-base font-bold text-stone-900 hover:text-stone-700 hover:no-underline py-4">
                {faq.pergunta}
              </AccordionTrigger>
              <AccordionContent className="text-xs sm:text-sm text-stone-600 leading-relaxed pb-4">
                {faq.resposta}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
