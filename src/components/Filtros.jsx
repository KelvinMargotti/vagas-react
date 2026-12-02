function BarraFiltros({
    filtros,
    alternarFiltro,
    limparFiltros,
    mostrarAlerta
}) {
    return (
        <aside>
            <div className="conteudo__header">
                <h3>Filtros</h3>
                <button
                    type="button"
                    id="btn-limpar"
                    className="btn-limpar"
                    onClick={limparFiltros}
                >
                    Limpar
                </button>
            </div>

            {mostrarAlerta && (
                <div className="alert">
                    Filtros limpos!
                </div>
            )}

            <div className="conteudo__filter">
                <p>Tipo de vaga</p>

                <label htmlFor="ck-efetivo">
                    <input
                        className="filtro"
                        type="checkbox"
                        id="ck-efetivo"
                        checked={filtros.tipo.includes("Efetivo")}
                        onChange={() => alternarFiltro("tipo", "Efetivo")}
                    /> Efetivo
                </label>
                <label htmlFor="ck-estagio">
                    <input
                        className="filtro"
                        type="checkbox"
                        id="ck-estagio"
                        checked={filtros.tipo.includes("Estágio")}
                        onChange={() => alternarFiltro("tipo", "Estágio")}
                    /> Estágio
                </label>
                <label htmlFor="ck-meio">
                    <input
                        className="filtro"
                        type="checkbox"
                        id="ck-meio"
                        checked={filtros.tipo.includes("Meio período")}
                        onChange={() => alternarFiltro("tipo", "Meio período")}
                    /> Meio período
                </label>
            </div>

            <div className="conteudo__filter">
                <p>Área</p>

                <label htmlFor="ck-engenharia">
                    <input
                        className="filtro"
                        type="checkbox"
                        id="ck-engenharia"
                        checked={filtros.area.includes("Engenharia")}
                        onChange={() => alternarFiltro("area", "Engenharia")}
                    /> Engenharia
                </label>
                <label htmlFor="ck-design">
                    <input
                        className="filtro"
                        type="checkbox"
                        id="ck-design"
                        checked={filtros.area.includes("Design")}
                        onChange={() => alternarFiltro("area", "Design")}
                    /> Design
                </label>
                <label htmlFor="ck-gestao">
                    <input
                        className="filtro"
                        type="checkbox"
                        id="ck-gestao"
                        checked={filtros.area.includes("Gestão")}
                        onChange={() => alternarFiltro("area", "Gestão")}
                    /> Gestão
                </label>
            </div>

            <div className="conteudo__filter">
                <p>Localização</p>

                <label htmlFor="ck-sp">
                    <input
                        className="filtro"
                        type="checkbox"
                        id="ck-sp"
                        checked={filtros.localizacao.includes("São Paulo")}
                        onChange={() => alternarFiltro("localizacao", "São Paulo")}
                    /> São Paulo
                </label>
                <label htmlFor="ck-sc">
                    <input
                        className="filtro"
                        type="checkbox"
                        id="ck-sc"
                        checked={filtros.localizacao.includes("Santa Catarina")}
                        onChange={() => alternarFiltro("localizacao", "Santa Catarina")}
                    /> Santa Catarina
                </label>
                <label htmlFor="ck-rs">
                    <input
                        className="filtro"
                        type="checkbox"
                        id="ck-rs"
                        checked={filtros.localizacao.includes("Rio Grande do Sul")}
                        onChange={() => alternarFiltro("localizacao", "Rio Grande do Sul")}
                    /> Rio Grande do Sul
                </label>
            </div>
        </aside>
    );
}

export default BarraFiltros;