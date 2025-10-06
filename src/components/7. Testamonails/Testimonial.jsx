import React, { useState } from 'react'
import './style.css'
const Testimonial = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const testimonials = [
        {
      quote: "This is the best product I've ever used!",
      author: "Jane Doe",
    },
    {
      quote: "I highly recommend this product to everyone!",
      author: "John Smith",
    },
    {
      quote: "This product has completely changed my life!",
      author: "Bob Johnson",
    },
    ];

    const handleClick = (action) => {
        if (action === "prev"){
            setCurrentIndex((currentIndex - 1 + testimonials.length) % testimonials.length);
        } else if (action === "next") {
            setCurrentIndex((currentIndex + 1) % testimonials.length);
        }
    }
  return (
    <div className='testimonials'>
        <div className='testimonial-quote'>
             "{testimonials[currentIndex].quote}"
        </div>
        
        <div className='testimonial-author'>
            {testimonials[currentIndex].author}
        </div>
        <div className="testimonials-nav">
            <button onClick={() => handleClick("prev")}>Prev</button>
            <button onClick={() => handleClick("next")}>Next</button>
        </div>
        
       
        
    </div>
  )
}

export default Testimonial
