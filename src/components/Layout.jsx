import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'

// Layout = "moldura" fixa das páginas: Header em cima, Footer embaixo
function Layout() {
  return (
    <>
      <Header />
      {/* Outlet = o buraco onde entra a página da rota atual (a HomePage, por ex.).
          Trocou de rota, troca só o que está aqui; Header e Footer ficam iguais */}
      <Outlet />
      <Footer />
    </>
  )
}

export default Layout
