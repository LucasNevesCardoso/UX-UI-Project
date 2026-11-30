import { useState } from 'react'
import { Link } from 'react-router'
import VagaCard from '../components/VagaCard'
import { salvarVaga } from '../services/vagasService'

// Opções aceitas pelo PDF para cada select
const MODELOS = ['Remoto', 'Híbrido', 'Presencial']
const TIPOS = ['Efetivo', 'Estágio', 'Temporário']
const AREAS = ['Engenharia', 'Design', 'Gestão']

// Os 7 campos do formulário, todos vazios no início
const FORM_VAZIO = {
  empresa: '',
  cargo: '',
  salario: '',
  modelo: '',
  tipo: '',
  area: '',
  descricao: '',
}

function CadastroPage() {
  const [form, setForm] = useState(FORM_VAZIO)     // tudo o que foi digitado
  const [erro, setErro] = useState('')             // mensagem de erro ('' = sem erro)
  const [vagaSalva, setVagaSalva] = useState(null) // null = ainda não enviou

  // Uma função serve para todos os campos: o atributo name do campo diz qual atualizar.
  // { ...form, [chave]: valor } cria um objeto NOVO (nunca altera o estado direto).
  function alterar(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function enviar(e) {
    e.preventDefault() // impede o navegador de recarregar a página

    // Se algum campo estiver vazio (ignorando espaços), mostra erro e para.
    // O form NÃO é limpo, então o que a pessoa digitou continua nos campos.
    const faltando = Object.values(form).some((valor) => valor.trim() === '')
    if (faltando) {
      setErro('Preencha todos os campos.')
      return
    }

    setErro('')
    setVagaSalva(salvarVaga(form)) // salva no navegador e guarda a vaga criada
  }

  // Depois de enviar: o formulário some e aparece a confirmação com o card da vaga
  if (vagaSalva) {
    return (
      <main className="pagina">
        <h2>Vaga publicada!</h2>
        {/* Mesmo componente da lista da home, recebendo os dados por props */}
        <VagaCard {...vagaSalva} />
        <Link to="/">Voltar para as vagas</Link>
      </main>
    )
  }

  return (
    <main className="pagina">
      <h2>Publicar vaga</h2>

      {/* noValidate desliga a validação do navegador para valer a nossa */}
      <form className="formulario" onSubmit={enviar} noValidate>
        <label>
          Empresa
          {/* Campo controlado: value vem do estado, onChange atualiza o estado */}
          <input name="empresa" value={form.empresa} onChange={alterar} />
        </label>

        <label>
          Cargo
          <input name="cargo" value={form.cargo} onChange={alterar} />
        </label>

        <label>
          Salário
          <input name="salario" value={form.salario} onChange={alterar} placeholder="R$ 10k-15k" />
        </label>

        <label>
          Modelo
          <select name="modelo" value={form.modelo} onChange={alterar}>
            <option value="">Selecione</option>
            {MODELOS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </label>

        <label>
          Tipo
          <select name="tipo" value={form.tipo} onChange={alterar}>
            <option value="">Selecione</option>
            {TIPOS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>

        <label>
          Área
          <select name="area" value={form.area} onChange={alterar}>
            <option value="">Selecione</option>
            {AREAS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </label>

        <label>
          Descrição
          <textarea name="descricao" rows="5" value={form.descricao} onChange={alterar} />
        </label>

        {erro && <p className="mensagem-erro">{erro}</p>}

        <button className="btn">Publicar vaga</button>
      </form>
    </main>
  )
}

export default CadastroPage
