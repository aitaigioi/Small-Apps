import React from 'react'
import './style.css'
import { useState } from 'react';
import { IoSearchCircle } from "react-icons/io5";
const HiddenSearchBar = () => {
    const [isVisible, setIsVisible] = React.useState(false);
    const [bgColor, setbgColor] = useState("white");
    const handleClick = (e) => {
        setbgColor("#585353ff");
        if (e.target.className === 'container') {
            setIsVisible(false);
            setbgColor("#9facb1ff")
        }
    }


  return (
    <section className='container' style={{backgroundColor: bgColor}} onClick={handleClick}>
        {isVisible ? (
            <input type="text" placeholder='Search...'/>
        ): (
             <IoSearchCircle size={40} onClick={() => setIsVisible(true)}/>  
        )}
         
    </section>
  )
}

export default HiddenSearchBar
