function DepoimentoCard({ texto, nome, cargo }) {
  return (
    <div className="depoimentos__card">
      <p>"{texto}"</p>
      <div className="depoimentos__avatar" aria-hidden="true">{nome.charAt(0)}</div>
      <p>{nome}</p>
      <span>{cargo}</span>
    </div>
  )
}

export default DepoimentoCard
