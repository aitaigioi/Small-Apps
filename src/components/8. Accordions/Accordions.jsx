import React, { useState } from 'react'
import './style.css'

const Accordions = ({title, content, index}) => {
  const [isVisible, setIsVisible ] = useState(false);

  return (
    <section className='accordion-card' key={index}>
      <div className="header" onClick={() => setIsVisible(!isVisible)}>
        <div>{title}</div>
        <p className="icon">{isVisible ? "-" : "+"}</p>
      </div>
      <div className="content">
        {isVisible && <p className="card-info">{content}</p>}
      </div>
    </section>
  )
}

export default Accordions


