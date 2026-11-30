// Um depoimento. Recebe tudo por props de quem o usa (Depoimentos.jsx).
// Os nomes entre chaves precisam ser iguais aos campos de data/depoimentos.js.
function DepoimentoCard({ texto, nome, cargo }) {
  return (
    <div className="depoimentos__card">
      <p>"{texto}"</p>
      <strong>{nome}</strong>
      <span>{cargo}</span>
    </div>
  )
}

export default DepoimentoCard
