import { Link } from 'react-router'

// Este componente NÃO busca dados: recebe tudo por props, de quem o usa (Vagas.jsx).
// Os nomes entre chaves precisam ser iguais aos campos do vagas.json.
function VagaCard({ id, empresa, cargo, salario, modelo, publicada }) {
  return (
    <div className="vagas__card">
      {/* empresa[0] = primeira letra do nome da empresa (ex.: "Lumen" -> "L") */}
      <div className="vagas__avatar">{empresa[0]}</div>
      <div className="vagas__body">
        {/* {chaves} mostram o valor da variável dentro do HTML */}
        <small>{empresa}</small>
        <p className="vagas__title">{cargo}</p>
        {/* Vagas cadastradas pelo usuário têm publicada = "agora" */}
        <span className="vagas__data">
          {publicada === 'agora' ? 'Publicada agora' : `Publicada há ${publicada}`}
        </span>
        {/* "R$ 20k-30k" vira "R$20K-30K": tira os espaços e põe em maiúsculas */}
        <p className="vagas__info">{salario.replace(/\s/g, '').toUpperCase()} · {modelo}</p>
      </div>
      <div className="vagas__actions">
        {/* Link troca de página sem recarregar. Vai para /vagas/1, /vagas/2...
            conforme o id da vaga (a página de detalhe é a issue #7) */}
        <Link className="btn-slide" to={`/vagas/${id}`}>
          <span className="btn-slide__texto">Ver vaga</span>
          <span className="btn-slide__icone">→</span>
        </Link>
      </div>
    </div>
  )
}

export default VagaCard
