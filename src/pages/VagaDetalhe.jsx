import { useState } from "react";
import { useParams, Link } from "react-router";
import vagaList from "../data/vagas.js";

function VagaDetalhe() {
    const { id } = useParams(); 

    const vagasLoop = vagaList.filter(item => {
        console.log('item')
        return item.id === Number(id);
    });

    const [formData, setFormData] = useState({
        nome: "",
        email: "",
        telefone: "",
        linkedin: "",
        portfolio: "",
        mensagem: "",
    });
    const [curriculo, setCurriculo] = useState(null);
    const [enviado, setEnviado] = useState(false);

    if (vagasLoop.length === 0) {
        return (
            <div className="detalhe-container">
                <div className="detalhe-card detalhe-vazio">
                    <h2>Vaga com o ID {id} não encontrada</h2>
                    <Link to="/" className="btn-voltar">Voltar para todas as vagas</Link>
                </div>
            </div>
        );
    }

    const vagaSelecionada = vagasLoop[0];
    const inicialEmpresa = vagaSelecionada.empresa
        ? vagaSelecionada.empresa.charAt(0).toUpperCase()
        : "?";

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        setEnviado(true);
    }

    return (
        <main className="detalhe-container">
            <Link to="/" className="link-voltar">← Voltar para vagas</Link>

            {/* Bloco 1: Detalhes da Vaga (sua base estilizada) */}
            <section className="detalhe-card">
                <div className="detalhe-header">
                    <div className="detalhe-avatar">{inicialEmpresa}</div>
                    <div>
                        <p className="detalhe-empresa">{vagaSelecionada.empresa}</p>
                        <h1 className="detalhe-cargo">{vagaSelecionada.cargo}</h1>
                    </div>
                </div>

                <div className="detalhe-badges">
                    <span className="badge">{vagaSelecionada.area}</span>
                    <span className="badge">{vagaSelecionada.tipo}</span>
                    <span className="badge">{vagaSelecionada.modelo}</span>
                    <span className="badge">{vagaSelecionada.localizacao}</span>
                    <span className="badge badge--destaque">{vagaSelecionada.salario}</span>
                </div>
            </section>

            {/* Bloco 2: Formulário ou Confirmação de Envio */}
            {enviado ? (
                <section className="detalhe-card detalhe-sucesso">
                    <h2>Candidatura enviada com sucesso!</h2>
                    <p>
                        Recebemos o seu perfil, <strong>{formData.nome}</strong>, para a vaga de{" "}
                        <strong>{vagaSelecionada.cargo}</strong> na <strong>{vagaSelecionada.empresa}</strong>.
                    </p>
                    <Link to="/" className="btn-primario">Ver outras vagas</Link>
                </section>
            ) : (
                <form className="detalhe-card candidatura-form" onSubmit={handleSubmit}>
                    <h2>Candidatar-se para esta vaga</h2>

                    <div className="form-group">
                        <label htmlFor="nome">Nome completo *</label>
                        <input
                            type="text"
                            id="nome"
                            name="nome"
                            required
                            placeholder="Ex: Maria Silva"
                            value={formData.nome}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="email">E-mail *</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                placeholder="maria@email.com"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="telefone">Telefone / WhatsApp *</label>
                            <input
                                type="tel"
                                id="telefone"
                                name="telefone"
                                required
                                placeholder="(11) 99999-9999"
                                value={formData.telefone}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="linkedin">LinkedIn</label>
                            <input
                                type="url"
                                id="linkedin"
                                name="linkedin"
                                placeholder="https://linkedin.com/in/seu-perfil"
                                value={formData.linkedin}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="portfolio">GitHub ou Portfólio</label>
                            <input
                                type="url"
                                id="portfolio"
                                name="portfolio"
                                placeholder="https://github.com/seu-usuario"
                                value={formData.portfolio}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="curriculo">Currículo (PDF) *</label>
                        <input
                            type="file"
                            id="curriculo"
                            accept=".pdf"
                            required
                            onChange={(e) => setCurriculo(e.target.files[0])}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="mensagem">Por que você quer essa vaga? (Opcional)</label>
                        <textarea
                            id="mensagem"
                            name="mensagem"
                            rows="4"
                            placeholder="Conte brevemente sobre sua experiência..."
                            value={formData.mensagem}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="btn-primario">
                        Enviar candidatura
                    </button>
                </form>
            )}
        </main>
    );
}

export default VagaDetalhe;