import { Link } from 'react-router'

function Footer(){
    return (
        <>
        <footer>
            <p>
                <strong>OpenBoard</strong> 2026 - Todos os direitos reservados
            </p>

            <nav>
                <span className="link-inativo">Entrar</span>
                <Link to="/publicar">Publicar vaga</Link>
                <span className="link-inativo">Sobre</span>
                <span className="link-inativo">Privacidade</span>
            </nav>
        </footer>
        </>
    )
}

export default Footer