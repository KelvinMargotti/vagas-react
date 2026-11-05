import { Link } from "react-router"
function Page404() {
    return (
        <div> 
            <h1>Ops!</h1>
            <p>
                404 - Página não encontrada
            </p>
            <Link to="/">Voltar para a página inicial</Link>
        </div>
    )
}

export default Page404;