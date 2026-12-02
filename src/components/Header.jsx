import { Link } from "react-router"

function Header() {
    return(
        <header className="header">
            <Link to="/home" className="header__logo">OpenBoard</Link>
            <div className="header__acoes">
                <Link to="/" className="header__link">Entrar</Link>
                <Link to="/publicar" className="btn">Publicar Vaga - $299</Link>
            </div>
        </header>
    )
}

export default Header;
