import { useState } from 'react'
import Hero from './Hero'

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function News() {
  const [email, setEmail] = useState('')
  const [erro, setErro] = useState('')
  const [emailAssinado, setEmailAssinado] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const valor = email.trim()

    if (!EMAIL_VALIDO.test(valor)) {
      setErro('Digite um e-mail válido, como seu@mail.com.')
      return
    }

    setErro('')
    setEmailAssinado(valor)
  }

  return (
    <Hero
      titulo="Vagas novas, toda quinta-feira"
      subtitulo="Um resumo curto das melhores vagas em startups direto no seu inbox."
    >
      <div className="cadastro">
        {emailAssinado ? (
          <p className="mensagem mensagem--sucesso">
            Inscrição confirmada! Enviaremos as vagas para {emailAssinado}.
          </p>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <input
              type="email"
              name="email"
              placeholder="seu@mail.com"
              aria-label="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="btn">Assinar</button>
            {erro && <p className="mensagem mensagem--erro" role="alert">{erro}</p>}
          </form>
        )}
      </div>
    </Hero>
  )
}

export default News
