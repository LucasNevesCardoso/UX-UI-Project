import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Hero from '../components/Hero'
import Vagas from '../components/Vagas'
import News from '../components/News'
import Depoimentos from '../components/Depoimentos'
import { buscarVagas } from '../services/vagasService'

function HomePage() {
  const [vagas, setVagas] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let cancelado = false

    async function carregar() {
      try {
        const dados = await buscarVagas()
        if (!cancelado) setVagas(dados)
      } catch (e) {
        if (!cancelado) setErro(e.message || 'Erro ao carregar as vagas.')
      } finally {
        if (!cancelado) setCarregando(false)
      }
    }

    carregar()
    return () => {
      cancelado = true
    }
  }, [])

  return (
    <>
      <Hero
        titulo="As melhores vagas em startups de tecnologia"
        subtitulo="Encontre oportunidades reais em empresas curadas. Sem cadastro, sem barreiras."
      >
        <Link to="/publicar" className="btn">Publicar vaga $299</Link>
      </Hero>

      <main className="conteudo">
        <Vagas vagas={vagas} carregando={carregando} erro={erro} />
      </main>

      <News />
      <Depoimentos />
    </>
  )
}

export default HomePage
