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
        <span className="vagas__badge">{salario}</span>
        <span className="vagas__badge vagas__badge--highlight">{modelo}</span>
      </div>
      <div className="vagas__actions">
        <span>Publicada há {publicada} atrás</span>
        {/* Link troca de página sem recarregar. Vai para /vagas/1, /vagas/2...
            conforme o id da vaga (a página de detalhe é a issue #7) */}
        <Link className="vagas__link" to={`/vagas/${id}`}>Ver vaga</Link>
      </div>
    </div>
  )
}

export default VagaCard
