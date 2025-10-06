import React from 'react'
import './style.css'
const Calculator = () => {
  const [input, setInput] = React.useState("");
    const handleClick = (e) => {
        console.log(e);
        setInput(input + e);
    }
    const handleCalculator = () => {
        console.log("Equal button clicked");
        try {
          const result = eval(input);
          setInput(result.toString());
        } catch (error) {
            setInput("Error");
        }
    }
    const clearCalculator = () => {
        setInput("");
    }
  return (
    <div className="container">
        <h1>Calculator Project</h1>
        <div className='input-container'>
          <label htmlFor="input">Result:</label>
          <input type="text" className="input" value={input} onChange={e => setInput(e.target.value)}/>
        </div>
        <div className="btn-container">
        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("+")}>+</button>
        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("-")}>-</button>
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("*")}>*</button>
        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={clearCalculator}>C</button>
        <button onClick={handleCalculator}>=</button>
        <button onClick={() => handleClick("/")}>/</button>
        </div>
    </div>
  )
}

export default Calculator
