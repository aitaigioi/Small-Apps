import React from 'react'
import './style.css'
import { useState } from 'react'
const Counter = () => {
    const [count, setCount] = useState(0);
    const increment = () => {
        setCount(count + 1);
    }
    const decrement = () => {
        setCount(count - 1);
    }
  return (
    <div>
    <div className='container'>
        <div className="number">{count}</div>    
    </div>
    <div className="btns-container">
        <button onClick={increment} className="increment">+</button>
        <button onClick={decrement} className="decrement">-</button>
    </div>
    </div>
  )
}

export default Counter
