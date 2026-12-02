import { Link } from "react-router"

function Page404() {
    return (
        <main className="login">
            <div className="login__card painel--centro">
                <h1 className="login__logo">Ops!</h1>
                <p>404 - Página não encontrada</p>
                <Link to="/" className="btn">Voltar para a página inicial</Link>
            </div>
        </main>
    )
}

export default Page404;
