import { Routes, Route } from 'react-router'
import './App.css' // CSS do projeto inteiro (é importado só aqui)
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import VagaPage from './pages/VagaPage'
import CadastroPage from './pages/CadastroPage'
import NaoEncontradaPage from './pages/NaoEncontradaPage'

// O App só decide QUAL página aparece em QUAL endereço (URL)
function App() {
  return (
    <Routes>
      {/* Rota "pai" sem path: todas as rotas dentro dela aparecem no lugar
          do <Outlet /> do Layout, com Header e Footer em volta */}
      <Route element={<Layout />}>
        {/* path="/" = endereço da home (http://localhost:5173/) */}
        <Route path="/" element={<HomePage />} />
        {/* :id é um pedaço variável da URL (lido com useParams na VagaPage) */}
        <Route path="/vagas/:id" element={<VagaPage />} />
        {/* Formulário de cadastro de vaga (aberto pelo Publicar vaga do Header e do Footer) */}
        <Route path="/publicar" element={<CadastroPage />} />
        {/* path="*" pega qualquer endereço que nenhuma rota acima casou: a 404 */}
        <Route path="*" element={<NaoEncontradaPage />} />
      </Route>
    </Routes>
  )
}

export default App
