import { useState } from 'react';
import vagaList from '../data/vagas.js';
import VagaCard from './VagaCard.jsx';
import BarraFiltros from './Filtros.jsx';

function Vagas() {
    const [filtros, setFiltros] = useState({
        tipo: [],
        area: [],
        localizacao: []
    });
    const [mostrarAlerta, setMostrarAlerta] = useState(false);
    const [busca, setBusca] = useState('');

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
        setBusca('');
        setMostrarAlerta(true);

        setTimeout(() => {
            setMostrarAlerta(false);
        }, 3000);
    }

    const vagasFiltradas = vagaList.filter((vaga) => {
        const bateTipo = filtros.tipo.length === 0 || filtros.tipo.includes(vaga.tipo);
        const bateArea = filtros.area.length === 0 || filtros.area.includes(vaga.area);
        const bateLocal = filtros.localizacao.length === 0 || filtros.localizacao.includes(vaga.localizacao);
        const bateBusca = vaga.cargo.toLowerCase().includes(busca.toLowerCase())
            || vaga.empresa.toLowerCase().includes(busca.toLowerCase());

        return bateTipo && bateArea && bateLocal && bateBusca;
    });

    return (
        <>
            <main className="vagas-lista">
                <div className="conteudo__header">
                    <h2>Últimas vagas</h2>
                    <span>{vagasFiltradas.length} {vagasFiltradas.length === 1 ? 'vaga' : 'vagas'} - atualizado agora</span>
                </div>

                <input
                    className="busca"
                    type="text"
                    placeholder="Buscar por cargo ou empresa..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                />

                {vagasFiltradas.length > 0 ? (
                    vagasFiltradas.map((vaga) => (
                        <VagaCard
                            id={vaga.id}
                            key={vaga.id}
                            empresa={vaga.empresa}
                            cargo={vaga.cargo}
                            salario={vaga.salario}
                            modelo={vaga.modelo}
                            area={vaga.area}
                            tipo={vaga.tipo}
                            localizacao={vaga.localizacao}
                            publicada={vaga.publicada}
                        />
                    ))
                ) : (
                    <div className="vagas-vazio">
                        <p className="vagas-vazio__titulo">Nenhuma vaga encontrada</p>
                        <p>Nenhuma vaga bate com os filtros selecionados.</p>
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