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
    return(
        <div className="card">
                    <div className="card__avatar">
                        V
                    </div>
                    <div className="card__text">
                        <p>Vercel</p>
                        <h3 className="card__title">Full-stack Enginner </h3>
                        <span className="card__badge">R$20k - R$30k</span>
                        <span className="card__badge">Remoto</span>
                    </div>
                    <div className="card__actions">
                        <span>2h</span>
                        <Link to={`/vaga/${id}`}>candidatar-se</Link>
                    </div>
                </div>
    )
}

export default VagaCard;