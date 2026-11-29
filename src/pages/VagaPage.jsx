import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { buscarVaga } from '../services/vagasService'

function VagaPage() {
  const { id } = useParams()
  const [vaga, setVaga] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let cancelado = false

    async function carregar() {
      try {
        const dados = await buscarVaga(id)
        if (!cancelado) setVaga(dados)
      } catch (e) {
        if (!cancelado) setErro(e.message || 'Erro ao carregar a vaga.')
      } finally {
        if (!cancelado) setCarregando(false)
      }
    }

    carregar()
    return () => {
      cancelado = true
    }
  }, [id])

  return (
    <main className="pagina">
      <Link to="/">Voltar para as vagas</Link>

      {carregando && <p className="mensagem">Carregando vaga...</p>}
      {erro && <p className="mensagem mensagem--erro" role="alert">{erro}</p>}
      {!carregando && !erro && !vaga && (
        <p className="mensagem">Vaga não encontrada.</p>
      )}

      {vaga && (
        <article className="vaga">
          <small>{vaga.empresa}</small>
          <h2>{vaga.cargo}</h2>
          <p>
            <span className="vagas__badge">{vaga.salario}</span>{' '}
            <span className="vagas__badge vagas__badge--highlight">{vaga.modelo}</span>{' '}
            <span className="vagas__badge">{vaga.tipo}</span>{' '}
            <span className="vagas__badge">{vaga.area}</span>
          </p>
          <p className="vaga__descricao">{vaga.descricao}</p>
          <small>Publicada: {vaga.publicada}</small>
        </article>
      )}
    </main>
  )
}

export default VagaPage
