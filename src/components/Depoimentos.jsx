import depoimentosList from '../data/depoimentos.js'

function Depoimentos() {
    return(
        <div className="depoimentos">
            {depoimentosList.map((item) => (
                <div className="depoimento" key={item.id}>
                    <p>"{item.texto}"</p>
                    <span className="depoimento__nome">{item.nome}</span>
                    <span className="depoimento__cargo">{item.cargo}</span>
                </div>
            ))}
        </div>
    )
}

export default Depoimentos
