import React from 'react'
import './style.css'
const ToggleBgColor = () => {
    const [backgroundColor, setBackgroundColor] = React.useState("white");
    const [textColor, setTextColor] = React.useState("black");
    const [buttonStyle, setButtonStyle] = React.useState("white");

    const handleClick = () => {
        setBackgroundColor(backgroundColor == "white" ? "#424141ff" : "white");
        setTextColor(backgroundColor == "white" ? "#c5b49aff" : "#3a95b9ff");
        setButtonStyle(backgroundColor === "white" ? "white": "#1b1b1b" );
    }
    return (
    <div style={{backgroundColor: backgroundColor, color: textColor}}>
      <button onClick={handleClick} style={{backgroundColor: buttonStyle, color:textColor, border: `2px solid ${textColor}`}}>{backgroundColor == "#424141ff" ? "White Theme": "Back theme"}</button>
      <section className="content">
        <h1>Welcome to A <br/> Real World</h1>
      </section>
    </div>
  )
}

export default ToggleBgColor
