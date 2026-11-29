import { useEffect, useState } from 'react'
import VagaCard from './VagaCard'

const TIPOS = ['Efetivo', 'Estágio', 'Temporário']
const AREAS = ['Engenharia', 'Design', 'Gestão']

function Vagas({ vagas, carregando, erro }) {
  const [tipos, setTipos] = useState([])
  const [areas, setAreas] = useState([])
  const [busca, setBusca] = useState('')

  // Dentro de um grupo vale "ou"; entre grupos (e a busca) vale "e".
  const termo = busca.trim().toLowerCase()
  const filtradas = vagas.filter(
    (vaga) =>
      (tipos.length === 0 || tipos.includes(vaga.tipo)) &&
      (areas.length === 0 || areas.includes(vaga.area)) &&
      vaga.cargo.toLowerCase().includes(termo),
  )

  const pronto = !carregando && !erro
  const total = filtradas.length

  useEffect(() => {
    document.title = pronto ? `${total} vagas | OpenBoard` : 'OpenBoard'
    return () => {
      document.title = 'OpenBoard'
    }
  }, [pronto, total])

  function alternar(lista, item) {
    return lista.includes(item) ? lista.filter((i) => i !== item) : [...lista, item]
  }

  function limpar() {
    setTipos([])
    setAreas([])
    setBusca('')
  }

  return (
    <>
      <section className="vagas">
        <div className="vagas__header">
          <h2>Últimas Vagas</h2>
          {pronto && <span>{total} vagas - Atualizado agora</span>}
        </div>

        <input
          type="search"
          className="vagas__busca"
          placeholder="Buscar por cargo"
          aria-label="Buscar por cargo"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />

        {carregando && <p className="mensagem">Carregando vagas...</p>}
        {erro && <p className="mensagem mensagem--erro" role="alert">{erro}</p>}
        {pronto && total === 0 && <p className="mensagem">Nenhuma vaga encontrada</p>}

        {pronto &&
          filtradas.map((vaga) => (
            <VagaCard
              key={vaga.id}
              id={vaga.id}
              empresa={vaga.empresa}
              cargo={vaga.cargo}
              salario={vaga.salario}
              modelo={vaga.modelo}
              publicada={vaga.publicada}
            />
          ))}
      </section>

      <aside className="filtros">
        <div className="filtros__header">
          <h3>Filtros</h3>
          <button type="button" className="link-btn" onClick={limpar}>
            limpar
          </button>
        </div>

        <div className="filtros__itens">
          <p>Tipo de vaga</p>
          {TIPOS.map((tipo) => (
            <label key={tipo}>
              <input
                type="checkbox"
                checked={tipos.includes(tipo)}
                onChange={() => setTipos(alternar(tipos, tipo))}
              />{' '}
              {tipo}
            </label>
          ))}
        </div>

        <div className="filtros__itens">
          <p>Área</p>
          {AREAS.map((area) => (
            <label key={area}>
              <input
                type="checkbox"
                checked={areas.includes(area)}
                onChange={() => setAreas(alternar(areas, area))}
              />{' '}
              {area}
            </label>
          ))}
        </div>
      </aside>
    </>
  )
}

export default Vagas
