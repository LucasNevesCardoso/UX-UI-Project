import { Link } from 'react-router'

function NaoEncontradaPage() {
  return (
    <main className="pagina">
      <h2>Página não encontrada (404)</h2>
      <p>O endereço que você abriu não existe.</p>
      <Link to="/">Voltar para a página inicial</Link>
    </main>
  )
}

export default NaoEncontradaPage
