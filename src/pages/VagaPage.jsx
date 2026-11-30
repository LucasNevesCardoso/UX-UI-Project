import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router'
import { buscarVaga } from '../services/vagasService'

function VagaPage() {
  // useParams lê o pedaço dinâmico da URL: em /vagas/3, id vale "3" (texto)
  const { id } = useParams()

  const [vaga, setVaga] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  // Roda quando a página abre e de novo se o id da URL mudar (por isso [id])
  useEffect(() => {
    async function carregar() {
      try {
        setVaga(await buscarVaga(id)) // devolve a vaga ou null se não existir
      } catch {
        setErro('Não foi possível carregar a vaga.')
      } finally {
        setCarregando(false)
      }
    }

    carregar()
  }, [id])

  return (
    <main className="pagina">
      {carregando && <p>Carregando vaga...</p>}
      {erro && <p>{erro}</p>}
      {!carregando && !erro && !vaga && <p>Vaga não encontrada.</p>}

      {vaga && (
        <article>
          <small>{vaga.empresa}</small>
          <h2>{vaga.cargo}</h2>
          <p className="vagas__info">
            {vaga.salario.replace(/\s/g, '').toUpperCase()} · {vaga.modelo}
          </p>
          <p className="vagas__data">
            {vaga.publicada === 'agora' ? 'Publicada agora' : `Publicada há ${vaga.publicada}`}
          </p>
          <p>{vaga.descricao}</p>
        </article>
      )}

      <Link to="/">Voltar para as vagas</Link>
    </main>
  )
}

export default VagaPage