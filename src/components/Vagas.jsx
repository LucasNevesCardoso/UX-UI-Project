import VagaCard from './VagaCard' //reaproveita o componente de VagaCard.jsx

function Vagas({ vagas, carregando, erro }) { //recebe as props de vagas, carregando e erro do componente HomePage.jsx
    return (
        <>
        <section className="vagas">

            <div className="vagas__header">
                <h2>Últimas Vagas</h2>
                <span>{vagas.length} vagas - Atualizado agora</span>
            </div>

            {/* cond && <p>..</p> = só desenha o <p> se a condição for verdadeira */}
            {carregando && <p>Carregando vagas...</p>}
            {erro && <p>{erro}</p>}
            {/* Só mostra a lista se já terminou de carregar e não houve erro.
                .map percorre o array e cria um VagaCard para cada vaga.
                key = identidade de cada item (obrigatória em listas).
                {...vaga} = espalha os campos da vaga como props (empresa=..., cargo=...) */}
            {!carregando && !erro && vagas.map((vaga) => (
                <VagaCard key={vaga.id} {...vaga} />
            ))}
        </section>
        {/* Filtros ainda estáticos; ganham estado e lógica na issue de filtros (#6) */}
        <aside className="filtros">
            <div className="filtros__header">
                <h3>Filtros</h3>
                <a href="">limpar</a>
            </div>

            <div className="filtros__itens">
                <p>Tipo de vaga</p>
                <label htmlFor="check_efetivo">
                    <input type="checkbox" name="check_efetivo" id="check_efetivo"/> Efetivo
                </label>
                <label htmlFor="check_estagio">
                    <input type="checkbox" name="check_estagio" id="check_estagio"/> Estágio
                </label>
                <label htmlFor="check_temp">
                    <input type="checkbox" name="check_temp" id="check_temp"/> Temporário
                </label>
            </div>

            <div className="filtros__itens">
                <p>Área</p>
                <label htmlFor="check_eng">
                    <input type="checkbox" name="check_eng" id="check_eng"/> Engenharia
                </label>
                <label htmlFor="check_design">
                    <input type="checkbox" name="check_design" id="check_design"/> Design
                </label>
                <label htmlFor="check_gestao">
                    <input type="checkbox" name="check_gestao" id="check_gestao"/> Gestão
                </label>
            </div>
        </aside>
        </>
    )
}

export default Vagas