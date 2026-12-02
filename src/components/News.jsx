import { useState } from 'react'

function News() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState ('');
    const [success, setSuccess] = useState ('')

    function handleOnClick(e) {
        e.preventDefault();

        if(!email.includes('@')) {
            setError('Por favor, insira um email válido.');
            setSuccess('')
            return;
        } else {
            setError('')
            setSuccess('Obrigado por assinar a nossa newsletter!')
            setEmail('');
        }
        
    }

    return(
        <form className="news">
            <input 
                value={email}
                onChange= {(e) => setEmail(e.target.value)}
                className="form__input"
                type="email"  
                placeholder="seu@email.com"
            />
            <button 
            className="btn" 
            type="submit"
            onClick= {handleOnClick}
            >Assinar</button>

            {error && <p className="news__mensagem news__mensagem--erro">{error}</p>}
            {success && <p className="news__mensagem news__mensagem--sucesso">{success}</p>}

        </form>
    )
}

export default News;