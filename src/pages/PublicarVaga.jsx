import { useState } from "react";
import { Link } from "react-router";


function PublicarVaga({ onAdicionarVaga }) {
    const [formData, setFormData] = useState({
        empresa: "",
        cargo: "",
        salario: "",
        modelo: "CLT",
        tipo: "Efetivo",
        area: "Engenharia",
        localizacao: "São Paulo",
    });

    const [publicada, setPublicada] = useState(false);
    const [novaVagaCriada, setNovaVagaCriada] = useState(null);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        // Monta o objeto exatamente no padrão do seu vagaList
        const novaVaga = {
            id: Date.now(), // Gera um ID único baseado no horário atual
            empresa: formData.empresa,
            cargo: formData.cargo,
            salario: formData.salario,
            modelo: formData.modelo,
            tipo: formData.tipo,
            area: formData.area,
            localizacao: formData.localizacao,
            publicada: "Agora",
        };

        // Se você passar uma função de estado via props do App.jsx, ela salva na lista real
        if (onAdicionarVaga) {
            onAdicionarVaga(novaVaga);
        }

        setNovaVagaCriada(novaVaga);
        setPublicada(true);
    }

    function handleNovaPublicacao() {
        setFormData({
            empresa: "",
            cargo: "",
            salario: "",
            modelo: "CLT",
            tipo: "Efetivo",
            area: "Engenharia",
            localizacao: "São Paulo",
        });
        setPublicada(false);
    }

    if (publicada && novaVagaCriada) {
        return (
            <main className="publicar-container">
                <div className="publicar-card publicar-sucesso">
                    <h2>Vaga publicada com sucesso!</h2>
                    <p>
                        A oportunidade de <strong>{novaVagaCriada.cargo}</strong> na{" "}
                        <strong>{novaVagaCriada.empresa}</strong> já está pronta.
                    </p>
                    <div className="sucesso-acoes">
                        <Link to="/" className="btn-primario">
                            Ver na lista de vagas
                        </Link>
                        <button
                            type="button"
                            className="btn-secundario"
                            onClick={handleNovaPublicacao}
                        >
                            Publicar outra vaga
                        </button>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="publicar-container">
            <Link to="/" className="link-voltar">← Voltar para vagas</Link>

            <form className="publicar-card publicar-form" onSubmit={handleSubmit}>
                <div className="form-header">
                    <h1>Publicar nova vaga</h1>
                    <p>Preencha os detalhes da oportunidade para exibi-la no mural.</p>
                </div>

                {/* Empresa e Cargo */}
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="empresa">Nome da Empresa *</label>
                        <input
                            type="text"
                            id="empresa"
                            name="empresa"
                            required
                            placeholder="Ex: Tech Solutions"
                            value={formData.empresa}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="cargo">Cargo / Título da Vaga *</label>
                        <input
                            type="text"
                            id="cargo"
                            name="cargo"
                            required
                            placeholder="Ex: Desenvolvedor Full-Stack"
                            value={formData.cargo}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Salário e Modelo */}
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="salario">Salário *</label>
                        <input
                            type="text"
                            id="salario"
                            name="salario"
                            required
                            placeholder="Ex: R$ 5.000,00"
                            value={formData.salario}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="modelo">Modelo de Contratação / Trabalho *</label>
                        <select
                            id="modelo"
                            name="modelo"
                            value={formData.modelo}
                            onChange={handleChange}
                        >
                            <option value="CLT">CLT</option>
                            <option value="PJ">PJ</option>
                            <option value="CLT/PJ">CLT/PJ</option>
                            <option value="Remoto">Remoto</option>
                            <option value="Híbrido">Híbrido</option>
                            <option value="Presencial">Presencial</option>
                        </select>
                    </div>
                </div>

                {/* Campos conectados aos filtros da barra lateral */}
                <div className="form-row-3">
                    <div className="form-group">
                        <label htmlFor="tipo">Tipo de Vaga *</label>
                        <select
                            id="tipo"
                            name="tipo"
                            value={formData.tipo}
                            onChange={handleChange}
                        >
                            <option value="Efetivo">Efetivo</option>
                            <option value="Estágio">Estágio</option>
                            <option value="Meio período">Meio período</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="area">Área *</label>
                        <select
                            id="area"
                            name="area"
                            value={formData.area}
                            onChange={handleChange}
                        >
                            <option value="Engenharia">Engenharia</option>
                            <option value="Design">Design</option>
                            <option value="Gestão">Gestão</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="localizacao">Localização *</label>
                        <select
                            id="localizacao"
                            name="localizacao"
                            value={formData.localizacao}
                            onChange={handleChange}
                        >
                            <option value="São Paulo">São Paulo</option>
                            <option value="Santa Catarina">Santa Catarina</option>
                            <option value="Rio Grande do Sul">Rio Grande do Sul</option>
                        </select>
                    </div>
                </div>

                <button type="submit" className="btn-primario">
                    Publicar vaga
                </button>
            </form>
        </main>
    );
}

export default PublicarVaga;