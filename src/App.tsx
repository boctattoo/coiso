import { useMemo, useState } from 'react'
import { AGENTS } from './agents'
import { DEFAULT_FORM_DATA } from './agents/types'
import type { TherapistFormData } from './agents/types'
import { ProfessionalForm } from './components/ProfessionalForm'
import { PromptOutput } from './components/PromptOutput'

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function App() {
  const [data, setData] = useState<TherapistFormData>(DEFAULT_FORM_DATA)

  const prompt = useMemo(() => AGENTS[data.tipo].build(data), [data])
  const fileName = useMemo(() => {
    const base = slugify(data.nome || `site-${data.tipo}`)
    return `stitch-prompt-${base || data.tipo}.txt`
  }, [data.nome, data.tipo])

  return (
    <div className="app">
      <header className="app__header">
        <h1>Agentes de site para psicólogos, psicanalistas e terapeutas</h1>
        <p>
          Preencha os dados do profissional. O agente da especialidade escolhida monta automaticamente um prompt
          pronto para colar no <strong>Google Stitch</strong>, sempre com layout disruptivo, impactante e cores fortes.
        </p>
      </header>

      <main className="app__main">
        <ProfessionalForm data={data} onChange={setData} />
        <PromptOutput prompt={prompt} fileName={fileName} />
      </main>
    </div>
  )
}

export default App
