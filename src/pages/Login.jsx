import { useState } from "react"
import { useNavigate } from 'react-router'

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [erro, setErro] = useState('');

    return (
        <main className="login">
            <form className="login__card" onSubmit={(e) => {
                e.preventDefault();

                if (email === '' || password === '') {
                    setErro('Preencha o e-mail e a senha.');
                    return;
                }

                navigate('/home')
            }}>
                <h1 className="login__logo">OpenBoard</h1>
                <p className="login__subtitulo">Entre para ver as melhores vagas em startups</p>

                <div className="form-group">
                    <label htmlFor="email">E-mail</label>
                    <input
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        placeholder="seu@email.com"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Senha</label>
                    <input
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                        placeholder="Sua senha"
                    />
                </div>

                {erro && <p className="erro-campo">{erro}</p>}

                <button className="btn btn--largo" type="submit">Entrar</button>
            </form>
        </main>
    )
}

export default Login;
