export type TipoProfissional = 'psicologo' | 'psicanalista' | 'terapeuta'

export type Modalidade = 'online' | 'presencial' | 'hibrido'

export interface TherapistFormData {
  tipo: TipoProfissional
  nome: string
  registro: string
  abordagem: string
  publicoAlvo: string
  especialidades: string
  diferenciais: string
  tomDeVoz: string
  cores: string
  modalidade: Modalidade
  cidade: string
  secoes: string[]
  ctaPrincipal: string
  observacoes: string
}

export const SECOES_DISPONIVEIS = [
  'Hero de impacto',
  'Sobre o profissional',
  'Abordagem / método',
  'Especialidades / serviços',
  'Diferenciais',
  'Depoimentos',
  'Perguntas frequentes',
  'Blog / conteúdo',
  'Contato / agendamento',
] as const

export const DEFAULT_FORM_DATA: TherapistFormData = {
  tipo: 'psicologo',
  nome: '',
  registro: '',
  abordagem: '',
  publicoAlvo: '',
  especialidades: '',
  diferenciais: '',
  tomDeVoz: '',
  cores: '',
  modalidade: 'online',
  cidade: '',
  secoes: ['Hero de impacto', 'Sobre o profissional', 'Abordagem / método', 'Especialidades / serviços', 'Contato / agendamento'],
  ctaPrincipal: '',
  observacoes: '',
}
