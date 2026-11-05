import { useParams } from "react-router";
import vagaList from "../data/vagas.js";
function VagaDetalhe() {
    const { id } = useParams(); 

    debugger
    console.log(vagaList)

    const vagasLoop = vagaList.filter(item => {
        console.log('item')
        return item.id === Number(id);
    });

    if (vagasLoop.length === 0) {
        return (
            <div>
                <h1>Vaga com o Id {id} não encontrada</h1>
            </div>
        )
    }

    const vagaSelecionada = vagasLoop[0];


    return (
        <div>
            <h1>Detalhes da Vaga {id}</h1>
            <h2>{vagaSelecionada.cargo}</h2>   
            <p>{vagaSelecionada.empresa}</p>
            <p>{vagaSelecionada.area}</p>
            <p>{vagaSelecionada.modelo} </p>
            <p>{vagaSelecionada.salario}</p>
        </div>
    )
}

export default VagaDetalhe;