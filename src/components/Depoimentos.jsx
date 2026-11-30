import DepoimentoCard from './DepoimentoCard'
import depoimentos from '../data/depoimentos'

function Depoimentos() {
  return (
    <section className="depoimentos">
      <h2>Quem já usa o OpenBoard</h2>
      <p>Depoimentos de recrutadores e candidatos que já fecharam vaga por aqui.</p>

      <div className="depoimentos__list">
        {/* .map cria um DepoimentoCard para cada item do array.
            key = identidade de cada item (obrigatória em listas).
            {...depoimento} espalha id, texto, nome e cargo como props */}
        {depoimentos.map((depoimento) => (
          <DepoimentoCard key={depoimento.id} {...depoimento} />
        ))}
      </div>
    </section>
  )
}

export default Depoimentos
