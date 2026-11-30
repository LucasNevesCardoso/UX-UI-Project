import { useState, useEffect } from 'react'
import VagaCard from './VagaCard'

// Opções dos filtros: o "valor" é o que está no vagas.json, o "rotulo" é o que aparece na tela
const TIPOS = ['Efetivo', 'Estágio', 'Temporário']
const AREAS = ['Engenharia', 'Design', 'Gestão']

function Vagas({ vagas, carregando, erro }) {
    // Três estados: quais tipos estão marcados, quais áreas e o texto da busca
    const [tipos, setTipos] = useState([])
    const [areas, setAreas] = useState([])
    const [busca, setBusca] = useState('')
    // Só importa no celular: o menu de filtros abre como uma gaveta pela esquerda
    const [menuAberto, setMenuAberto] = useState(false)

    // Marca/desmarca uma opção SEM alterar o array original (o PDF proíbe push/splice):
    // se já está marcada, filter cria um array novo sem ela; senão, [...lista, item] cria um novo com ela
    function alternar(lista, setLista, valor) {
        if (lista.includes(valor)) {
            setLista(lista.filter((item) => item !== valor))
        } else {
            setLista([...lista, valor])
        }
    }

    function limpar() {
        setTipos([])
        setAreas([])
        setBusca('')
    }

    // Lista que realmente aparece. Regras:
    // - dentro de um grupo vale "OU" (Estágio + Efetivo mostra os dois tipos)
    // - entre grupos e busca vale "E" (Estágio + Design mostra só quem é os dois)
    // - grupo sem nada marcado = não filtra
    const vagasFiltradas = vagas.filter((vaga) => {
        const passaTipo = tipos.length === 0 || tipos.includes(vaga.tipo)
        const passaArea = areas.length === 0 || areas.includes(vaga.area)
        const passaBusca = vaga.cargo.toLowerCase().includes(busca.toLowerCase())
        return passaTipo && passaArea && passaBusca
    })

    const pronto = !carregando && !erro

    // Título da aba do navegador: "N vagas | OpenBoard".
    // Roda de novo toda vez que mudar a quantidade (dependências no array final).
    useEffect(() => {
        document.title = pronto ? `${vagasFiltradas.length} vagas | OpenBoard` : 'OpenBoard'
    }, [pronto, vagasFiltradas.length])

    return (
        <>
        <section className="vagas">

            <div className="vagas__header">
                <h2>Últimas Vagas</h2>
                <span>{pronto ? vagasFiltradas.length : 0} vagas - Atualizado agora</span>
            </div>

            {/* Input controlado: o valor vem do estado e cada letra digitada atualiza o estado */}
            
            {/* Botão que abre o menu de filtros (só aparece no celular) */}
            <button type="button" className="btn btn-outline filtros__toggle" onClick={() => setMenuAberto(true)}>
                Filtros
            </button>

            <div className="vagas__busca-container">
                <input
                type="text"
                placeholder="Digite um cargo para a busca"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                />
            </div>
            

            {carregando && <p>Carregando vagas...</p>}
            {erro && <p>{erro}</p>}
            {pronto && vagasFiltradas.length === 0 && <p>Nenhuma vaga encontrada</p>}
            {pronto && vagasFiltradas.map((vaga) => (
                <VagaCard key={vaga.id} {...vaga} />
            ))}
        </section>
        {/* Fundo escurecido atrás do menu aberto: clicar nele fecha o menu */}
        {menuAberto && <div className="filtros__overlay" onClick={() => setMenuAberto(false)} />}
        <aside className={menuAberto ? 'filtros filtros--aberto' : 'filtros'}>
            <div className="filtros__header">
                <h3>Filtros</h3>
                <button type="button" className="filtros__fechar" onClick={() => setMenuAberto(false)} aria-label="Fechar filtros">✕</button>
            </div>

            <div className="filtros__itens">
                <p>Tipo de vaga</p>
                {TIPOS.map((tipo) => (
                    <label key={tipo}>
                        {/* checked + onChange = checkbox controlado pelo estado */}
                        <input
                            type="checkbox"
                            checked={tipos.includes(tipo)}
                            onChange={() => alternar(tipos, setTipos, tipo)}
                        /> {tipo}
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
                            onChange={() => alternar(areas, setAreas, area)}
                        /> {area}
                    </label>
                ))}
            </div>

            <div className="filtros__footer">
                {/* button em vez de <a href>: "limpar" não leva a lugar nenhum, só executa uma ação */}
                <button type="button" className="filtros__limpar" onClick={limpar}>Limpar</button>
            </div>
        </aside>
        </>
    )
}

export default Vagas