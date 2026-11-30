import { Link } from 'react-router'

function Header(){
    return (
        <>
        <header>
            <h1>OpenBoard</h1>
            <div>
                {/* span: Entrar ainda não leva a lugar nenhum (link interno só com Link) */}
                <span className="link-inativo">Entrar</span>
                {/* Link troca de página sem recarregar; a classe btn dá o visual de botão */}
                <Link className="btn" to="/publicar">Publicar vaga $299</Link>
            </div>
        </header>
        </>
    )
}

export default Header