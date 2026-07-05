import type { TherapistFormData } from './types'
import { STITCH_INTRO, buildContextoBlock, buildEstiloDisruptivo, buildObservacoesBlock, buildSecoesBlock } from './shared'

export function buildTerapeutaPrompt(data: TherapistFormData): string {
  return `${STITCH_INTRO}

${buildContextoBlock(data, 'Terapeuta')}

${buildEstiloDisruptivo(data.cores)}

${buildSecoesBlock(data.secoes)}

TOM E NARRATIVA (terapias diversas / abordagens não regulamentadas por conselho único):
- Deixar explícito o método/linha de trabalho (ex: terapia holística, terapia de casal, coaching terapêutico, terapias integrativas) para não confundir o visitante sobre o escopo do serviço.
- Copy pode ser mais próxima e inspiradora que a de um consultório clínico tradicional, mas sem virar promessa vazia.

REGRAS DE CONTEÚDO:
- Não fazer alegações pseudo-médicas: não prometer "cura" de doenças, não usar termos que sugiram prática da medicina ou psicologia clínica sem a formação correspondente.
- Depoimentos são permitidos aqui (não há vedação de conselho profissional específico), mas devem ser reais, com consentimento explícito do cliente e sem prometer resultados generalizados a partir de um caso individual.
- Se o profissional também for psicólogo(a) ou médico(a) com registro, exibir esse registro com destaque e seguir as regras éticas do conselho correspondente.
- Incluir aviso de que o site não substitui atendimento de emergência (ex: CVV 188) quando o público-alvo envolver saúde mental.
${buildObservacoesBlock(data.observacoes)}
Gere o design completo (desktop e mobile) seguindo essas diretrizes.`
}
