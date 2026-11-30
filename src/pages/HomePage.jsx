import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import Hero from '../components/Hero'
import Vagas from '../components/Vagas'
import News from '../components/News'
import Depoimentos from '../components/Depoimentos'
// Importa os componentes que formam a home, além da função buscarVagas do service
import { buscarVagas } from '../services/vagasService'
// buscarVagas() é quem faz o fetch do vagas.json. A página não sabe de onde
// os dados vêm: só chama a função e espera o resultado.

function HomePage() {
  // useState cria uma "caixa" que guarda um valor e redesenha a tela quando ele muda.
  // const [valor, funçãoQueTroca] = useState(valorInicial)
  const [vagas, setVagas] = useState([])        // lista de vagas: começa vazia
  const [carregando, setCarregando] = useState(true) // true = ainda esperando a resposta
  const [erro, setErro] = useState('')          // texto do erro ('' = sem erro)

  // useEffect roda código "de fora" da tela. Com [] no final, roda UMA vez,
  // quando a página abre.
  useEffect(() => {
    async function carregar() {
      try {
        // await = espera o fetch terminar antes de seguir
        const dados = await buscarVagas()
        // Só aqui a caixa é preenchida; é isso que faz a lista aparecer na tela
        setVagas(dados)
      } catch {
        // Se o fetch falhar (arquivo não existe, JSON quebrado...), guarda a mensagem
        setErro('Não foi possível carregar as vagas.')
      } finally {
        // Roda sempre, deu certo ou errado: terminou o "Carregando..."
        setCarregando(false)
      }
    }

    carregar()
  }, [])

  return (
    <>
      {/* Hero com children: o Link (visual de botão) entra no lugar de {children} */}
      <Hero
        titulo="As melhores vagas em startups de tecnologia"
        subtitulo="Encontre oportunidades reais em empresas curadas. Sem cadastro, sem barreiras."
      >
        <Link className="btn" to="/publicar">Publicar vaga $299</Link>
      </Hero>
      <main className="conteudo">
        {/* Aqui a HomePage MANDA os dados para o Vagas, por props:
            nomeDaProp={valor}. O Vagas recebe com function Vagas({ vagas, ... }) */}
        <Vagas vagas={vagas} carregando={carregando} erro={erro} />
      </main>
      <News />
      <Depoimentos />
    </>
  )
}

export default HomePage
