import { Link } from 'react-router'

function NaoEncontradaPage() {
  return (
    <main className="pagina">
      <h2>404 - Página não encontrada</h2>
      <p className="mensagem">O endereço que você acessou não existe no OpenBoard.</p>
      <Link to="/">Ir para a página inicial</Link>
    </main>
  )
}

export default NaoEncontradaPage
