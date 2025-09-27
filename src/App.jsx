import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cart from './Components/Cart/Cart';

function App() {
  const [count, setCount] = useState(0)
const description = "El calzado para hombre Nike Roshe One Print ofrece transpirabilidad, amortiguación ligera y un estilo audaz, con una entresuela de unidad inyectada y una parte superior de malla colorida."
  return (


    <div>
    <Cart titulo="Nike Roshe One Print" precio="L.2500 " buttonText='¡Compra Ya!' descripcion={description}/>
    </div>
  )
}

export default App
