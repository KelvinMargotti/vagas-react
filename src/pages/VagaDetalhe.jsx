import { useState } from "react";
import { useParams, Link } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import vagaList from "../data/vagas.js";

function VagaDetalhe() {
    const { id } = useParams();

    const [candidatouId, setCandidatouId] = useState(null);

    const vagasLoop = vagaList.filter((item) => item.id === Number(id));
    const vagaSelecionada = vagasLoop[0];

    if (!vagaSelecionada) {
        return (
            <div>
                <Header />
                <main className="pagina-container">
                    <section className="painel painel--centro">
                        <h2>Vaga com o ID {id} não encontrada</h2>
                        <Link to="/home" className="btn">Voltar para todas as vagas</Link>
                    </section>
                </main>
                <Footer />
            </div>
        );
    }

    const inicialEmpresa = vagaSelecionada.empresa.charAt(0).toUpperCase();
    const candidatou = candidatouId === vagaSelecionada.id;

    const vagaAnterior = vagaList.filter((item) => item.id === vagaSelecionada.id - 1)[0];
    const proximaVaga = vagaList.filter((item) => item.id === vagaSelecionada.id + 1)[0];

    return (
        <div>
            <Header />

            <main className="pagina-container">
                <Link to="/home" className="link-voltar">← Voltar para vagas</Link>

                <section className="painel">
                    <div className="detalhe-header">
                        <div className="detalhe-avatar">{inicialEmpresa}</div>
                        <div>
                            <p className="detalhe-empresa">{vagaSelecionada.empresa}</p>
                            <h1 className="detalhe-cargo">{vagaSelecionada.cargo}</h1>
                            <span className="detalhe-publicada">Publicada há {vagaSelecionada.publicada}</span>
                        </div>
                    </div>

                    <div className="detalhe-grid">
                        <div className="detalhe-item">
                            <span className="detalhe-item__label">Salário</span>
                            <span className="detalhe-item__valor">{vagaSelecionada.salario}</span>
                        </div>
                        <div className="detalhe-item">
                            <span className="detalhe-item__label">Modelo</span>
                            <span className="detalhe-item__valor">{vagaSelecionada.modelo}</span>
                        </div>
                        <div className="detalhe-item">
                            <span className="detalhe-item__label">Tipo de vaga</span>
                            <span className="detalhe-item__valor">{vagaSelecionada.tipo}</span>
                        </div>
                        <div className="detalhe-item">
                            <span className="detalhe-item__label">Área</span>
                            <span className="detalhe-item__valor">{vagaSelecionada.area}</span>
                        </div>
                        <div className="detalhe-item">
                            <span className="detalhe-item__label">Localização</span>
                            <span className="detalhe-item__valor">{vagaSelecionada.localizacao}</span>
                        </div>
                    </div>

                    {candidatou ? (
                        <div className="mensagem mensagem--sucesso">
                            Candidatura enviada! A <strong>{vagaSelecionada.empresa}</strong> vai receber o seu perfil
                            para a vaga de <strong>{vagaSelecionada.cargo}</strong>.
                        </div>
                    ) : (
                        <button
                            type="button"
                            className="btn btn--largo"
                            onClick={() => setCandidatouId(vagaSelecionada.id)}
                        >
                            Candidatar-se
                        </button>
                    )}
                </section>

                <nav className="detalhe-navegacao">
                    {vagaAnterior ? (
                        <Link to={`/vaga/${vagaAnterior.id}`} className="btn btn--secundario">← Vaga anterior</Link>
                    ) : <span />}
                    {proximaVaga && (
                        <Link to={`/vaga/${proximaVaga.id}`} className="btn btn--secundario">Próxima vaga →</Link>
                    )}
                </nav>
            </main>

            <Footer />
        </div>
    );
}

export default VagaDetalhe;
