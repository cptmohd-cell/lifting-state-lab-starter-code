import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import CounterDisplay from './components/CounterDisplay'
import CounterControls from './components/CounterControls'
import ProductList from './components/ProductList'
import CartSummary from './components/CartSummary'

function App() {
  const [count, setCount] = useState(0)
  const [cartCount, setCartCount] = useState(0)

  const handleIncrement = () => {
    setCount((count) => count + 1);
  };

  const handleDecrement = () => {
    setCount((count) => count - 1);
  };

  const addToCart = (product) => {
    console.log("Adding to cart:", product.name);
    setCartCount((prev) => prev + 1);
  };

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      
      <section className="counter-section">
        <h2>Exercise 1: Counter</h2>
        <CounterDisplay count={count} />
        <CounterControls 
          handleIncrement={handleIncrement} 
          handleDecrement={handleDecrement} 
        />
      </section>

      <section className="cart-section" style={{ marginTop: '40px' }}>
        <h2>Exercise 2: Shopping Cart</h2>
        <ProductList addToCart={addToCart} />
        <CartSummary cartCount={cartCount} />
      </section>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
