import { useState } from 'react'
import Hero from './Hero'

function News() {
    // email: o que a pessoa digitou. erro: texto do erro. enviado: true depois de assinar
    const [email, setEmail] = useState('')
    const [erro, setErro] = useState('')
    const [enviado, setEnviado] = useState(false)

    function assinar(e) {
        // Sem isso o formulário recarrega a página inteira ao enviar
        e.preventDefault()

        // Regra simples de e-mail: algo + @ + algo + . + algo, sem espaços
        const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())

        if (!valido) {
            setErro('Digite um e-mail válido.')
            return
        }

        setErro('')
        setEnviado(true)
    }

    return (
        // Mesmo componente Hero do topo da home, agora com o formulário como children
        <Hero
            titulo="Vagas novas, toda quinta-feira"
            subtitulo="Um resumo curto das melhores vagas em startups direto no seu inbox."
        >
            {/* Se já assinou, mostra só a mensagem; senão, o formulário */}
            {enviado ? (
                <p>Pronto! Enviaremos as vagas para {email}.</p>
            ) : (
                <div className="cadastro">
                    {/* noValidate: desliga a validação do navegador para a nossa aparecer */}
                    <form onSubmit={assinar} noValidate>
                        {/* Input controlado: o valor vem do estado e cada letra o atualiza */}
                        <input
                            type="email"
                            placeholder="seu@mail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <button className="btn">Assinar</button>
                    </form>
                    {erro && <p>{erro}</p>}
                </div>
            )}
        </Hero>
    )
}

export default News
