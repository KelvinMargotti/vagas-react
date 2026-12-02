import { Link } from "react-router"

function VagaCard({
    id,
    empresa,
    cargo,
    salario,
    modelo,
    area,
    tipo,
    localizacao,
    publicada,
}) {

    const inicialEmpresa = empresa ? empresa.charAt(0).toUpperCase() : "?";

    return(
        <div className="card">
            <div className="card__avatar">
                {inicialEmpresa}
            </div>
            <div className="card__text">
                <p className="card__empresa">{empresa}</p>
                <h3 className="card__title">{cargo}</h3>
                <div className="card__badges">
                    <span className="card__badge card__badge--salario">{salario}</span>
                    <span className="card__badge">{modelo}</span>
                    <span className="card__badge">{tipo}</span>
                    <span className="card__badge">{area}</span>
                    <span className="card__badge">{localizacao}</span>
                </div>
            </div>
            <div className="card__actions">
                <span className="card__time">{publicada}</span>
                <Link to={`/vaga/${id}`} className="card__link">
                    candidatar-se
                </Link>
            </div>
        </div>
    )
}

export default VagaCard;
