import type { TherapistFormData } from './types'
import { STITCH_INTRO, buildContextoBlock, buildEstiloDisruptivo, buildObservacoesBlock, buildSecoesBlock } from './shared'

export function buildPsicanalistaPrompt(data: TherapistFormData): string {
  const registro = data.registro.trim()
  const linhaRegistro = registro ? `Registro profissional: ${registro}` : 'Registro profissional: [inserir CRP, se também for psicólogo(a), ou formação em psicanálise]'

  return `${STITCH_INTRO}

${buildContextoBlock(data, 'Psicanalista')}
${linhaRegistro}

${buildEstiloDisruptivo(data.cores)}

${buildSecoesBlock(data.secoes)}

TOM E NARRATIVA (particular à psicanálise):
- Priorizar o processo sobre a solução rápida: a copy deve comunicar escuta, tempo de elaboração e trabalho sobre o inconsciente, não "passos" ou "protocolos" prontos.
- Evitar linguagem de autoajuda ou promessas de resultado imediato; o convite é para uma "primeira entrevista" ou "conversa preliminar", não uma "consulta" no sentido médico.
- Textos podem ser mais discursivos e reflexivos que os de um site clínico tradicional, mesmo dentro do layout ousado.

REGRAS DE CONTEÚDO:
- Não incluir depoimentos de analisandos/pacientes — preserva o sigilo e evita configurar publicidade enganosa. Se "Depoimentos" estiver nas seções, substitua por uma seção de Perguntas Frequentes ou por trechos autorais sobre a escuta analítica.
- Não prometer cura, diagnóstico ou prazo de análise.
- Deixar claro que o site não substitui o processo analítico presencial/remoto nem atende emergências (incluir contato de emergência, ex: CVV 188).
${buildObservacoesBlock(data.observacoes)}
Gere o design completo (desktop e mobile) seguindo essas diretrizes.`
}
