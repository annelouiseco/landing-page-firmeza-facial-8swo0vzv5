import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Loader2, CheckCircle2, Send, Sparkles, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cadastrarInteressada, type LeadFirmezaRecord } from '@/services/leads'
import { formatPhoneBR } from '@/lib/masks'
import { getWhatsAppUrl } from '@/lib/constants'

const leadSchema = z.object({
  nome: z
    .string()
    .min(2, 'Informe seu nome completo ou como prefere ser chamada')
    .max(80, 'Nome muito longo'),
  whatsapp: z
    .string()
    .min(14, 'Informe um WhatsApp válido com DDD, ex: (11) 98765-4321')
    .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, 'Informe o WhatsApp completo com DDD'),
  email: z.string().email('Informe um e-mail válido no formato nome@exemplo.com'),
  fase: z.enum(['prevencao', 'alerta', 'consolidacao', 'transformacao'], {
    message: 'Selecione a fase que melhor descreve sua pele hoje',
  }),
})

type LeadFormValues = z.infer<typeof leadSchema>

const FASE_LABELS: Record<string, string> = {
  prevencao: 'Fase 01: Prevenção (perda inicial de viço e elasticidade)',
  alerta: 'Fase 02: Alerta (flacidez visível no contorno mandibular)',
  consolidacao: 'Fase 03: Consolidação (flacidez moderada no rosto, pescoço e colo)',
  transformacao: 'Fase 04: Transformação (flacidez intensa ou pós-grande emagrecimento)',
}

export function FormularioInteressadas() {
  const [leadSalvo, setLeadSalvo] = useState<LeadFirmezaRecord | null>(null)
  const [erroEnvio, setErroEnvio] = useState<string | null>(null)

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    mode: 'onTouched',
    defaultValues: {
      nome: '',
      whatsapp: '',
      email: '',
      fase: undefined as unknown as LeadFormValues['fase'],
    },
  })

  const { isSubmitting } = form.formState

  async function onSubmit(values: LeadFormValues) {
    setErroEnvio(null)
    try {
      const record = await cadastrarInteressada({
        nome: values.nome,
        whatsapp: values.whatsapp,
        email: values.email,
        fase: values.fase,
      })
      setLeadSalvo(record)
    } catch (err: unknown) {
      console.error('Erro ao registrar interesse:', err)
      setErroEnvio(
        'Não foi possível registrar agora. Por favor, tente novamente ou fale conosco diretamente pelo WhatsApp.',
      )
    }
  }

  function handleReset() {
    setLeadSalvo(null)
    form.reset({
      nome: '',
      whatsapp: '',
      email: '',
      fase: undefined as unknown as LeadFormValues['fase'],
    })
  }

  return (
    <section id="diagnostico" className="py-16 md:py-24 bg-white border-b border-stone-200/80">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="rounded-3xl border border-stone-200 bg-gradient-to-b from-stone-50/70 to-white p-6 sm:p-10 lg:p-12 shadow-sm">
          {leadSalvo ? (
            /* Tela de Confirmação Sucesso */
            <div
              className="text-center py-6 sm:py-10 space-y-5 animate-fade-in"
              role="status"
              aria-live="polite"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-inner">
                <CheckCircle2 className="h-10 w-10" aria-hidden="true" />
              </div>

              <div className="space-y-2 max-w-md mx-auto">
                <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  Interesse Confirmado
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-stone-900">
                  Obrigada, {leadSalvo.nome.split(' ')[0]}!
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  Seu diagnóstico para a{' '}
                  <strong className="text-stone-900 font-semibold">
                    {FASE_LABELS[leadSalvo.fase]}
                  </strong>{' '}
                  foi registrado com sucesso em nossa base de cuidados LIFTZI.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-stone-50 border border-stone-200/80 max-w-md mx-auto text-left text-xs space-y-1.5 text-stone-600">
                <p>
                  <strong className="text-stone-800">E-mail:</strong> {leadSalvo.email}
                </p>
                <p>
                  <strong className="text-stone-800">WhatsApp:</strong> {leadSalvo.whatsapp}
                </p>
                <p>
                  <strong className="text-stone-800">Data de Envio:</strong>{' '}
                  {new Date(leadSalvo.created).toLocaleString('pt-BR')}
                </p>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={getWhatsAppUrl(
                    `Olá! Acabei de me cadastrar no diagnóstico da LIFTZI para a ${FASE_LABELS[leadSalvo.fase]}. Meu nome é ${leadSalvo.nome}. Gostaria de falar com uma especialista.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-700 transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Iniciar conversa prioritária no WhatsApp</span>
                </a>

                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="w-full sm:w-auto rounded-full text-xs font-semibold"
                >
                  Cadastrar outra pessoa ou rever dados
                </Button>
              </div>
            </div>
          ) : (
            /* Formulário Ativo */
            <div>
              <div className="text-center space-y-3 max-w-xl mx-auto mb-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-900 uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5 text-amber-600" />
                  Atendimento & Diagnóstico Personalizado
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-900">
                  Receba o protocolo ideal para a firmeza da sua pele
                </h2>
                <p className="text-stone-600 text-xs sm:text-sm">
                  Preencha seus dados abaixo para receber uma orientação direta da nossa equipe
                  dermocosmética sobre a dosagem ideal para a sua fase atual.
                </p>
                <p className="text-[11px] text-stone-400">
                  Campos com <span className="text-red-500 font-bold">*</span> são obrigatórios.
                </p>
              </div>

              {erroEnvio && (
                <div
                  className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-800"
                  role="alert"
                >
                  {erroEnvio}
                </div>
              )}

              <Form {...form}>
                <form
                  noValidate
                  onSubmit={(e) =>
                    isSubmitting ? e.preventDefault() : form.handleSubmit(onSubmit)(e)
                  }
                  className="space-y-5 max-w-xl mx-auto"
                >
                  {/* Campo Nome */}
                  <FormField
                    control={form.control}
                    name="nome"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Nome completo ou como prefere ser chamada{' '}
                          <span aria-hidden="true" className="text-red-500">
                            *
                          </span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            autoComplete="name"
                            placeholder="Ex: Ana Clara Silveira"
                            required
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Campo WhatsApp */}
                  <FormField
                    control={form.control}
                    name="whatsapp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          WhatsApp com DDD{' '}
                          <span aria-hidden="true" className="text-red-500">
                            *
                          </span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            placeholder="(00) 00000-0000"
                            required
                            value={field.value}
                            onChange={(e) => field.onChange(formatPhoneBR(e.target.value))}
                            onBlur={field.onBlur}
                            name={field.name}
                            ref={field.ref}
                          />
                        </FormControl>
                        <FormDescription className="text-[11px] text-stone-500">
                          Usaremos apenas para enviar orientações sobre seu ritual.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Campo E-mail */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Seu melhor e-mail{' '}
                          <span aria-hidden="true" className="text-red-500">
                            *
                          </span>
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            autoComplete="email"
                            spellCheck={false}
                            placeholder="exemplo@email.com"
                            required
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Campo Fase da Firmeza (Select) */}
                  <FormField
                    control={form.control}
                    name="fase"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Em qual fase da firmeza você se identifica hoje?{' '}
                          <span aria-hidden="true" className="text-red-500">
                            *
                          </span>
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger ref={field.ref}>
                              <SelectValue placeholder="Selecione a fase mais próxima da sua pele" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="prevencao">
                              Fase 01 · Prevenção (perda inicial de elasticidade)
                            </SelectItem>
                            <SelectItem value="alerta">
                              Fase 02 · Alerta (flacidez mandibular/bigode chinês visível)
                            </SelectItem>
                            <SelectItem value="consolidacao">
                              Fase 03 · Consolidação (sobra de pele em mandíbula, pescoço e colo)
                            </SelectItem>
                            <SelectItem value="transformacao">
                              Fase 04 · Transformação (perda acentuada após emagrecimento rápido)
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription className="text-[11px] text-stone-500">
                          Consulte a seção "As 4 Fases" acima para entender cada estágio.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Botão de Envio */}
                  <Button
                    type="submit"
                    aria-disabled={isSubmitting}
                    className="w-full rounded-full py-6 text-base font-bold bg-stone-900 text-white hover:bg-stone-800 shadow-lg transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Enviando dados...</span>
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                        <span>Quero receber meu protocolo de firmeza</span>
                      </>
                    )}
                  </Button>

                  <p className="text-[11px] text-center text-stone-400">
                    Seus dados estão protegidos. Não enviamos spam nem compartilhamos suas
                    informações.
                  </p>
                </form>
              </Form>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
