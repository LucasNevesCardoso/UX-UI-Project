import { Link } from 'react-router'

function Header() {
  return (
    <header>
      <h1>
        <Link to="/" className="logo">OpenBoard</Link>
      </h1>
      <div className="header__acoes">
        <span className="link-inativo">Entrar</span>
        <Link to="/publicar" className="btn">Publicar vaga $299</Link>
      </div>
    </header>
  )
}

export default Header
