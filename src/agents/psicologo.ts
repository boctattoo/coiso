import type { TherapistFormData } from './types'
import { STITCH_INTRO, buildContextoBlock, buildEstiloDisruptivo, buildObservacoesBlock, buildSecoesBlock, fallback } from './shared'

export function buildPsicologoPrompt(data: TherapistFormData): string {
  const registro = fallback(data.registro, '[inserir número do CRP]')

  return `${STITCH_INTRO}

${buildContextoBlock(data, `Psicólogo(a) clínico(a) — CRP ${registro}`)}

${buildEstiloDisruptivo(data.cores)}

${buildSecoesBlock(data.secoes)}

REGRAS DE CONTEÚDO (Código de Ética Profissional do Psicólogo / Resolução CFP de publicidade):
- Não incluir depoimentos de pacientes como prova social — é vedado pela publicidade regulamentada pelo CFP. Se "Depoimentos" estiver nas seções, substitua por citações genéricas sobre o método de trabalho ou por uma seção de Perguntas Frequentes.
- Não prometer cura, resultados garantidos, prazos de tratamento ou comparações com outros profissionais.
- Deixar claro que o site é informativo e não substitui avaliação clínica presencial nem atendimento de urgência/emergência (incluir contato de emergência, ex: CVV 188).
- Exibir o número do CRP de forma visível, normalmente no rodapé e na seção de contato.
- Linguagem baseada em evidências, sem sensacionalismo, mesmo com o visual sendo ousado.
${buildObservacoesBlock(data.observacoes)}
Gere o design completo (desktop e mobile) seguindo essas diretrizes.`
}
