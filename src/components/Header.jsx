import { Link } from 'react-router'

function Header(){
    return (
        <>
        <header>
            <h1>OpenBoard</h1>
            <div>
                {/* Entrar ainda não leva a lugar nenhum: botão com contorno, sem ação */}
                <button type="button" className="btn btn-outline">Entrar</button>
                {/* Link troca de página sem recarregar; a classe btn dá o visual de botão */}
                <Link className="btn" to="/publicar">Publicar vaga $299</Link>
            </div>
        </header>
        </>
    )
}

export default Header