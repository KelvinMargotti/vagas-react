import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Depoimentos from './components/Depoimentos'
import News from './components/News'
import Vagas from './components/Vagas'
import VagaCard from './components/VagaCard'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
        <Header/>

        <Hero
        title="As melhores vagas em startups de tecnologia"
        subtitle="Encontre oportunidades reais em empresas curadas. Sem cadastro, sem barreiras"
        >
            <button class="btn" type="submit">Assinar</button>
        </Hero>   

        <div className="conteudo">
            <Vagas />
        </div>

         <Hero
        title="Vagas novas, toda quinta-feira"
        subtitle="Um resumo curto das melhores vagas direto no seu inbox"
        >
            <News/>
        </Hero>

        <section>
            <Hero    
                title= "Quem já usa o OpenBoard"
                subtitle= "Depoimentos de recrutadores e candidatos que já fecharam vaga por aqui." 
            >
                <Depoimentos/>
            </Hero>
        </section>

        <Footer/>

    </div>
   )
}

export default App
