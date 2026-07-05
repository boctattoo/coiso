import type { ChangeEvent } from 'react'
import { AGENTS } from '../agents'
import type { Modalidade, TherapistFormData, TipoProfissional } from '../agents/types'
import { SECOES_DISPONIVEIS } from '../agents/types'

interface Props {
  data: TherapistFormData
  onChange: (data: TherapistFormData) => void
}

export function ProfessionalForm({ data, onChange }: Props) {
  function set<K extends keyof TherapistFormData>(key: K, value: TherapistFormData[K]) {
    onChange({ ...data, [key]: value })
  }

  function handleText(key: keyof TherapistFormData) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(key, e.target.value as never)
  }

  function toggleSecao(secao: string) {
    const has = data.secoes.includes(secao)
    set('secoes', has ? data.secoes.filter((s) => s !== secao) : [...data.secoes, secao])
  }

  return (
    <form className="form" onSubmit={(e) => e.preventDefault()}>
      <fieldset>
        <legend>Tipo de profissional</legend>
        <div className="pills">
          {(Object.keys(AGENTS) as TipoProfissional[]).map((tipo) => (
            <button
              key={tipo}
              type="button"
              className={`pill ${data.tipo === tipo ? 'pill--active' : ''}`}
              onClick={() => set('tipo', tipo)}
            >
              {AGENTS[tipo].label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid">
        <label>
          Nome do profissional / clínica
          <input value={data.nome} onChange={handleText('nome')} placeholder="Ex: Ana Souza Psicologia" />
        </label>

        <label>
          Registro profissional {data.tipo === 'psicologo' ? '(CRP)' : '(opcional)'}
          <input value={data.registro} onChange={handleText('registro')} placeholder="Ex: CRP 06/123456" />
        </label>

        <label>
          Abordagem / método
          <input value={data.abordagem} onChange={handleText('abordagem')} placeholder="Ex: TCC, psicanálise, gestalt..." />
        </label>

        <label>
          Público-alvo
          <input value={data.publicoAlvo} onChange={handleText('publicoAlvo')} placeholder="Ex: adultos, casais, executivos..." />
        </label>

        <label className="span-2">
          Especialidades / queixas atendidas
          <textarea value={data.especialidades} onChange={handleText('especialidades')} placeholder="Ex: ansiedade, luto, burnout, relacionamentos..." rows={2} />
        </label>

        <label className="span-2">
          Diferenciais
          <textarea value={data.diferenciais} onChange={handleText('diferenciais')} placeholder="O que torna o atendimento único" rows={2} />
        </label>

        <label>
          Tom de voz
          <input value={data.tomDeVoz} onChange={handleText('tomDeVoz')} placeholder="Ex: acolhedor, direto, provocador..." />
        </label>

        <label>
          Cores fortes preferidas
          <input value={data.cores} onChange={handleText('cores')} placeholder="Ex: roxo elétrico, amarelo ácido, preto" />
        </label>

        <label>
          Modalidade
          <select value={data.modalidade} onChange={(e) => set('modalidade', e.target.value as Modalidade)}>
            <option value="online">Online</option>
            <option value="presencial">Presencial</option>
            <option value="hibrido">Híbrido</option>
          </select>
        </label>

        <label>
          Cidade (se presencial/híbrido)
          <input value={data.cidade} onChange={handleText('cidade')} placeholder="Ex: São Paulo, SP" />
        </label>

        <label className="span-2">
          Call-to-action principal
          <input value={data.ctaPrincipal} onChange={handleText('ctaPrincipal')} placeholder='Ex: "Agende sua primeira sessão"' />
        </label>
      </div>

      <fieldset>
        <legend>Seções do site</legend>
        <div className="checkboxes">
          {SECOES_DISPONIVEIS.map((secao) => (
            <label key={secao} className="checkbox">
              <input type="checkbox" checked={data.secoes.includes(secao)} onChange={() => toggleSecao(secao)} />
              {secao}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="span-2">
        Observações adicionais
        <textarea value={data.observacoes} onChange={handleText('observacoes')} placeholder="Qualquer outro detalhe que o Stitch deva considerar" rows={2} />
      </label>
    </form>
  )
}
