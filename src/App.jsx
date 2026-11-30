import { Routes, Route } from 'react-router'
import './App.css' // CSS do projeto inteiro (é importado só aqui)
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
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
        {/* As outras rotas (/vagas/:id, /publicar, *) entram na issue #7 */}
      <Route path="/vagas/:id" element={<VagaPage />} />
      <Route path="*" element={<NaoEncontradaPage />} />
      </Route>
    </Routes>
  )
}

export default App
