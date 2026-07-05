import { useState } from 'react'

interface Props {
  prompt: string
  fileName: string
}

export function PromptOutput({ prompt, fileName }: Props) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    await navigator.clipboard.writeText(prompt)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function handleDownload() {
    const blob = new Blob([prompt], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = fileName
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="output">
      <div className="output__header">
        <h2>Prompt para o Google Stitch</h2>
        <div className="output__actions">
          <button type="button" onClick={handleCopy}>
            {copied ? 'Copiado!' : 'Copiar'}
          </button>
          <button type="button" onClick={handleDownload}>
            Baixar .txt
          </button>
        </div>
      </div>
      <textarea className="output__text" readOnly value={prompt} rows={26} />
    </div>
  )
}
