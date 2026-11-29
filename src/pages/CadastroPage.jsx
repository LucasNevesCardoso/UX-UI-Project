import { useState } from 'react'
import { Link } from 'react-router'
import VagaCard from '../components/VagaCard'
import { salvarVaga } from '../services/vagasService'

const MODELOS = ['Remoto', 'Híbrido', 'Presencial']
const TIPOS = ['Efetivo', 'Estágio', 'Temporário']
const AREAS = ['Engenharia', 'Design', 'Gestão']

const FORM_INICIAL = {
  empresa: '',
  cargo: '',
  salario: '',
  modelo: MODELOS[0],
  tipo: TIPOS[0],
  area: AREAS[0],
  descricao: '',
}

function CadastroPage() {
  const [form, setForm] = useState(FORM_INICIAL)
  const [erro, setErro] = useState('')
  const [vagaCriada, setVagaCriada] = useState(null)

  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  function handleSubmit(e) {
    e.preventDefault()

    const algumVazio = Object.values(form).some((valor) => valor.trim() === '')
    if (algumVazio) {
      setErro('Preencha todos os campos antes de publicar a vaga.')
      return
    }

    try {
      const dados = Object.fromEntries(
        Object.entries(form).map(([campo, valor]) => [campo, valor.trim()]),
      )
      setVagaCriada(salvarVaga(dados))
      setErro('')
    } catch {
      setErro('Não foi possível salvar a vaga neste navegador.')
    }
  }

  if (vagaCriada) {
    return (
      <main className="pagina">
        <h2>Vaga publicada!</h2>
        <p className="mensagem mensagem--sucesso">
          Sua vaga foi cadastrada e já aparece na lista de vagas.
        </p>
        <VagaCard
          id={vagaCriada.id}
          empresa={vagaCriada.empresa}
          cargo={vagaCriada.cargo}
          salario={vagaCriada.salario}
          modelo={vagaCriada.modelo}
          publicada={vagaCriada.publicada}
        />
        <Link to="/">Voltar para as vagas</Link>
      </main>
    )
  }

  return (
    <main className="pagina">
      <h2>Publicar vaga</h2>

      <form className="formulario" onSubmit={handleSubmit} noValidate>
        <label>
          Empresa
          <input type="text" name="empresa" value={form.empresa} onChange={handleChange} />
        </label>

        <label>
          Cargo
          <input type="text" name="cargo" value={form.cargo} onChange={handleChange} />
        </label>

        <label>
          Salário
          <input
            type="text"
            name="salario"
            placeholder="R$ 8k-12k"
            value={form.salario}
            onChange={handleChange}
          />
        </label>

        <label>
          Modelo
          <select name="modelo" value={form.modelo} onChange={handleChange}>
            {MODELOS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </label>

        <label>
          Tipo
          <select name="tipo" value={form.tipo} onChange={handleChange}>
            {TIPOS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>

        <label>
          Área
          <select name="area" value={form.area} onChange={handleChange}>
            {AREAS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </label>

        <label>
          Descrição
          <textarea
            name="descricao"
            rows="4"
            value={form.descricao}
            onChange={handleChange}
          />
        </label>

        {erro && <p className="mensagem mensagem--erro" role="alert">{erro}</p>}

        <button className="btn">Publicar vaga</button>
      </form>
    </main>
  )
}

export default CadastroPage
