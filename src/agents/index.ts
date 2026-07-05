import type { TherapistFormData, TipoProfissional } from './types'
import { buildPsicologoPrompt } from './psicologo'
import { buildPsicanalistaPrompt } from './psicanalista'
import { buildTerapeutaPrompt } from './terapeuta'

export interface Agent {
  label: string
  build: (data: TherapistFormData) => string
}

export const AGENTS: Record<TipoProfissional, Agent> = {
  psicologo: { label: 'Psicólogo(a)', build: buildPsicologoPrompt },
  psicanalista: { label: 'Psicanalista', build: buildPsicanalistaPrompt },
  terapeuta: { label: 'Terapeuta', build: buildTerapeutaPrompt },
}

export * from './types'
