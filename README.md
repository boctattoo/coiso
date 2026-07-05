# coiso
app do dark

## Agentes de site para psicólogos, psicanalistas e terapeutas

Web app (Vite + React + TypeScript) com um formulário que coleta os dados de um profissional
de saúde mental e gera automaticamente um prompt pronto para colar no **Google Stitch**.

Há três agentes especializados (`src/agents/`), um por profissão — psicólogo, psicanalista e
terapeuta —, cada um com tom de voz e regras de conteúdo próprias (ex: restrições éticas do
Código de Ética do Psicólogo/CFP quanto a depoimentos e promessas de cura). Todo prompt gerado
exige do Stitch um layout **disruptivo, impactante e com cores fortes**, fugindo do clichê visual
pastel dos sites de terapia.

### Rodando localmente

```bash
npm install
npm run dev
```

### Build de produção

```bash
npm run build
```
