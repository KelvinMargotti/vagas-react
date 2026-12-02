import { useState } from "react";
import { Link } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

const formInicial = {
    empresa: "",
    cargo: "",
    salario: "",
    modelo: "",
    tipo: "",
    area: "",
    localizacao: "",
};

function salvar() {
}

function PublicarVaga() {
    const [formData, setFormData] = useState(formInicial);
    const [erros, setErros] = useState({});
    const [sucesso, setSucesso] = useState(false);
    const [mostrarErro, setMostrarErro] = useState(false);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (erros[name]) {
            setErros((prev) => ({ ...prev, [name]: "" }));
        }
    }

    function handleSubmit(e) {
        e.preventDefault();

        const novosErros = {};
        let temErro = false;

        if (formData.empresa.trim() === "") {
            novosErros.empresa = "Preencha a empresa.";
            temErro = true;
        }
        if (formData.cargo.trim() === "") {
            novosErros.cargo = "Preencha o cargo.";
            temErro = true;
        }
        if (formData.salario.trim() === "") {
            novosErros.salario = "Preencha o salário.";
            temErro = true;
        }
        if (formData.modelo.trim() === "") {
            novosErros.modelo = "Preencha o modelo.";
            temErro = true;
        }
        if (formData.tipo.trim() === "") {
            novosErros.tipo = "Preencha o tipo de vaga.";
            temErro = true;
        }
        if (formData.area.trim() === "") {
            novosErros.area = "Preencha a área.";
            temErro = true;
        }
        if (formData.localizacao.trim() === "") {
            novosErros.localizacao = "Preencha a localização.";
            temErro = true;
        }

        setErros(novosErros);
        setMostrarErro(temErro);

        if (temErro) {
            return;
        }

        salvar();
        setSucesso(true);
    }

    function handleNovaPublicacao() {
        setFormData(formInicial);
        setErros({});
        setMostrarErro(false);
        setSucesso(false);
    }

    return (
        <div>
            <Header />

            <main className="pagina-container">
                <Link to="/home" className="link-voltar">← Voltar para vagas</Link>

                {sucesso ? (
                    <section className="painel painel--sucesso">
                        <h2>Vaga publicada com sucesso!</h2>
                        <p>
                            A vaga de <strong>{formData.cargo}</strong> na{" "}
                            <strong>{formData.empresa}</strong> foi enviada.
                        </p>
                        <div className="acoes">
                            <Link to="/home" className="btn">Ver lista de vagas</Link>
                            <button type="button" className="btn btn--secundario" onClick={handleNovaPublicacao}>
                                Publicar outra vaga
                            </button>
                        </div>
                    </section>
                ) : (
                    <form className="painel" onSubmit={handleSubmit}>
                        <h1>Publicar nova vaga</h1>
                        <p className="painel__subtitulo">Preencha os dados da oportunidade. Todos os campos são obrigatórios.</p>

                        {mostrarErro && (
                            <div className="mensagem mensagem--erro">
                                Preencha todos os campos obrigatórios antes de salvar.
                            </div>
                        )}

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="empresa">Empresa *</label>
                                <input
                                    type="text"
                                    id="empresa"
                                    name="empresa"
                                    placeholder="Ex: Tech Solutions"
                                    className={erros.empresa ? "input--erro" : ""}
                                    value={formData.empresa}
                                    onChange={handleChange}
                                />
                                {erros.empresa && <span className="erro-campo">{erros.empresa}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="cargo">Cargo *</label>
                                <input
                                    type="text"
                                    id="cargo"
                                    name="cargo"
                                    placeholder="Ex: Desenvolvedor Front-end"
                                    className={erros.cargo ? "input--erro" : ""}
                                    value={formData.cargo}
                                    onChange={handleChange}
                                />
                                {erros.cargo && <span className="erro-campo">{erros.cargo}</span>}
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="salario">Salário *</label>
                                <input
                                    type="text"
                                    id="salario"
                                    name="salario"
                                    placeholder="Ex: R$ 5.000,00"
                                    className={erros.salario ? "input--erro" : ""}
                                    value={formData.salario}
                                    onChange={handleChange}
                                />
                                {erros.salario && <span className="erro-campo">{erros.salario}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="modelo">Modelo *</label>
                                <select
                                    id="modelo"
                                    name="modelo"
                                    className={erros.modelo ? "input--erro" : ""}
                                    value={formData.modelo}
                                    onChange={handleChange}
                                >
                                    <option value="">Selecione...</option>
                                    <option value="CLT">CLT</option>
                                    <option value="PJ">PJ</option>
                                    <option value="CLT/PJ">CLT/PJ</option>
                                    <option value="Remoto">Remoto</option>
                                    <option value="Híbrido">Híbrido</option>
                                    <option value="Presencial">Presencial</option>
                                </select>
                                {erros.modelo && <span className="erro-campo">{erros.modelo}</span>}
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="tipo">Tipo de vaga *</label>
                                <select
                                    id="tipo"
                                    name="tipo"
                                    className={erros.tipo ? "input--erro" : ""}
                                    value={formData.tipo}
                                    onChange={handleChange}
                                >
                                    <option value="">Selecione...</option>
                                    <option value="Efetivo">Efetivo</option>
                                    <option value="Estágio">Estágio</option>
                                    <option value="Meio período">Meio período</option>
                                </select>
                                {erros.tipo && <span className="erro-campo">{erros.tipo}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="area">Área *</label>
                                <select
                                    id="area"
                                    name="area"
                                    className={erros.area ? "input--erro" : ""}
                                    value={formData.area}
                                    onChange={handleChange}
                                >
                                    <option value="">Selecione...</option>
                                    <option value="Engenharia">Engenharia</option>
                                    <option value="Design">Design</option>
                                    <option value="Gestão">Gestão</option>
                                </select>
                                {erros.area && <span className="erro-campo">{erros.area}</span>}
                            </div>

                            <div className="form-group">
                                <label htmlFor="localizacao">Localização *</label>
                                <select
                                    id="localizacao"
                                    name="localizacao"
                                    className={erros.localizacao ? "input--erro" : ""}
                                    value={formData.localizacao}
                                    onChange={handleChange}
                                >
                                    <option value="">Selecione...</option>
                                    <option value="São Paulo">São Paulo</option>
                                    <option value="Santa Catarina">Santa Catarina</option>
                                    <option value="Rio Grande do Sul">Rio Grande do Sul</option>
                                </select>
                                {erros.localizacao && <span className="erro-campo">{erros.localizacao}</span>}
                            </div>
                        </div>

                        <button type="submit" className="btn btn--largo">
                            Salvar vaga
                        </button>
                    </form>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default PublicarVaga;
