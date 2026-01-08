import { useState } from 'react'
import './App.css'
import logoImg from '../src/assets/logo.png'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <main className='container'>
        <img src={logoImg} alt="Logo da Calculadora" className='logo' />
        <h1 className='title'>Qual melhor opção?</h1>

        <form className='form'>
          <label>Alcool (preço por litro):</label>
          <input type="number" className='input' placeholder='4,90' min="1" step="0.01"  required/>
          <label>Gasolina (preço por litro):</label>
          <input type="number" className='input' placeholder='4,90' min="1" step="0.01"  required/>
          <input type="submit" value="Calcular" className='button'/>
        </form>
      </main>
    </div>
  )
}

export default App
