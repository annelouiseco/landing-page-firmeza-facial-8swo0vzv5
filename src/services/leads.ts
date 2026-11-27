import pb from '@/lib/pocketbase/client'

export type FaseFirmeza = 'prevencao' | 'alerta' | 'consolidacao' | 'transformacao'

export interface LeadFirmezaData {
  nome: string
  whatsapp: string
  email: string
  fase: FaseFirmeza
}

export interface LeadFirmezaRecord extends LeadFirmezaData {
  id: string
  created: string
  updated: string
}

export async function cadastrarInteressada(data: LeadFirmezaData): Promise<LeadFirmezaRecord> {
  const cleanData = {
    nome: data.nome.trim(),
    whatsapp: data.whatsapp.trim(),
    email: data.email.trim().toLowerCase(),
    fase: data.fase,
  }

  const record = await pb.collection('leads_firmeza').create<LeadFirmezaRecord>(cleanData)
  return record
}
