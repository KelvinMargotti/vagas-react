import React, { useState } from 'react';
import vagaList from '../data/vagas.js';
import VagaCard from './VagaCard.jsx';
import BarraFiltros from './Filtros.jsx';

function Vagas() {
    // Agora o estado separa cada grupo de filtro
    const [filtros, setFiltros] = useState({
        tipo: [],
        area: [],
        localizacao: []
    });
    const [mostrarAlerta, setMostrarAlerta] = useState(false);

    // Recebe a categoria ("tipo", "area" ou "localizacao") e o valor marcado
    function alternarFiltro(categoria, valor) {
        setFiltros((prev) => {
            const listaAtual = prev[categoria];
            const novaLista = listaAtual.includes(valor)
                ? listaAtual.filter((item) => item !== valor)
                : [...listaAtual, valor];

            return {
                ...prev,
                [categoria]: novaLista
            };
        });
    }

    function limparFiltros() {
        setFiltros({
            tipo: [],
            area: [],
            localizacao: []
        });
        setMostrarAlerta(true);

        setTimeout(() => {
            setMostrarAlerta(false);
        }, 3000);
    }

    // Lógica: OU dentro da mesma categoria, E entre categorias diferentes
    const vagasFiltradas = vagaList.filter((vaga) => {
        const bateTipo = filtros.tipo.length === 0 || filtros.tipo.includes(vaga.tipo);
        const bateArea = filtros.area.length === 0 || filtros.area.includes(vaga.area);
        const bateLocal = filtros.localizacao.length === 0 || filtros.localizacao.includes(vaga.localizacao);

        return bateTipo && bateArea && bateLocal;
    });

    return (
        <>
            <main>
                <div className="conteudo__header">
                    <h2>Últimas vagas</h2>
                    <span>{vagasFiltradas.length} vagas - atualizado agora</span>
                </div>

                {/* Verifica se encontrou vagas ou exibe o aviso de lista vazia */}
                {vagasFiltradas.length > 0 ? (
                    vagasFiltradas.map((vaga) => (
                        <VagaCard
                            id={vaga.id}
                            key={vaga.id}
                            empresa={vaga.empresa}
                            cargo={vaga.cargo}
                            salario={vaga.salario}
                            modelo={vaga.modelo}
                            publicada={vaga.publicada}
                        />
                    ))
                ) : (
                    <div className="vagas-vazio">
                        <p>Nenhuma vaga encontrada com os filtros selecionados.</p>
                        <button 
                            type="button" 
                            className="btn-limpar" 
                            onClick={limparFiltros}
                        >
                            Limpar filtros e ver todas as vagas
                        </button>
                    </div>
                )}
            </main>

            <BarraFiltros
                filtros={filtros}
                alternarFiltro={alternarFiltro}
                limparFiltros={limparFiltros}
                mostrarAlerta={mostrarAlerta}
            />
        </>
    );
}

export default Vagas;