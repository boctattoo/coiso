import type { TherapistFormData } from './types'

export function fallback(value: string, placeholder: string): string {
  return value.trim().length > 0 ? value.trim() : placeholder
}

export function buildEstiloDisruptivo(cores: string): string {
  const paleta = fallback(cores, 'defina uma paleta de 2-3 cores altamente saturadas e contrastantes, ex: roxo elétrico + amarelo ácido + preto')
  return `ESTILO VISUAL (obrigatório, não negociável):
Fuja completamente do clichê visual de sites de terapia (tons pastel, azul bebê, verde sálvia, imagens de estoque de mãos entrelaçadas ou pedras de equilíbrio). O site deve ter um design DISRUPTIVO e IMPACTANTE:
- Paleta de cores fortes, vibrantes e de alto contraste: ${paleta}.
- Tipografia grande, ousada, estilo display, com hierarquia extrema entre título e corpo de texto (títulos podem ocupar boa parte da viewport).
- Layout assimétrico: blocos que quebram o grid tradicional, sobreposições, elementos diagonais ou rotacionados, cards que "vazam" da grade.
- Hero de abertura com impacto imediato: frase de efeito curta e direta que já comunica a proposta de transformação, sem enrolação.
- Espaços negativos dramáticos combinados com elementos gráficos abstratos (formas orgânicas, blobs, gradientes vibrantes, texturas) em vez de fotos de estoque genéricas.
- Botões e cards com microinterações e estados de hover marcantes.
- Design mobile-first e totalmente responsivo, mas sem perder o impacto visual nas telas pequenas.`
}

export function buildSecoesBlock(secoes: string[]): string {
  if (secoes.length === 0) return 'SEÇÕES DO SITE: a definir pelo Stitch com base no contexto acima.'
  return `SEÇÕES DO SITE (nesta ordem):\n${secoes.map((s, i) => `${i + 1}. ${s}`).join('\n')}`
}

export function buildContextoBlock(data: TherapistFormData, tituloProfissional: string): string {
  return `CONTEXTO PROFISSIONAL:
- Nome/Marca: ${fallback(data.nome, '[nome do profissional ou da clínica]')}
- Profissão: ${tituloProfissional}
- Abordagem/método de trabalho: ${fallback(data.abordagem, '[ex: TCC, psicanálise, gestalt, sistêmica...]')}
- Público-alvo: ${fallback(data.publicoAlvo, '[ex: adultos, casais, adolescentes...]')}
- Especialidades / queixas atendidas: ${fallback(data.especialidades, '[ex: ansiedade, luto, burnout, relacionamentos...]')}
- Diferenciais: ${fallback(data.diferenciais, '[o que torna o atendimento único]')}
- Modalidade de atendimento: ${data.modalidade}${data.cidade ? ` (${data.cidade})` : ''}
- Tom de voz desejado: ${fallback(data.tomDeVoz, '[ex: acolhedor, direto, provocador, sério...]')}
- Call-to-action principal: ${fallback(data.ctaPrincipal, '[ex: "Agende sua primeira sessão"]')}`
}

export function buildObservacoesBlock(observacoes: string): string {
  const texto = observacoes.trim()
  if (!texto) return ''
  return `\nOBSERVAÇÕES ADICIONAIS:\n${texto}\n`
}

export const STITCH_INTRO = `Gere, no Google Stitch, o design completo (desktop e mobile) de um site institucional seguindo as diretrizes abaixo.`
