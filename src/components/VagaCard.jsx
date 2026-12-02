import { Link } from "react-router"
function VagaCard({
    id,
    empresa,
    cargo,
    salario,
    modelo,
    area,
    publicada,

}) {

const inicialEmpresa = empresa ? empresa.charAt(0).toUpperCase() : "?";

    return(
        <div className="card">
                    <div className="card__avatar">
                        {inicialEmpresa}
                    </div>
                    <div className="card__text">
                        <p>{empresa}</p>
                        <h3 className="card__title">{cargo}</h3>
                        <span className="card__badge">{salario}</span>
                        <span className="card__badge">{modelo}</span>
                    </div>
                    <div className="card__actions">
                        <span className="card__time">{publicada}</span>
                        <Link to={`/vaga/${id}`} className= "card__link">
                        candidatar-se
                        </Link>
                    </div>
                </div>
    )
}

export default VagaCard;



