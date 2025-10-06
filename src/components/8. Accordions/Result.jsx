import React from 'react'
import Accordions from './Accordions'
import accordionData from './content'
const Result = () => {
    const data = accordionData;
    console.log(data);
  return (
    <div className='accordion'>
     
      {
        data.map(({title, content}, index) =>{
            
            return <Accordions title={title} content={content} key={index}/>;
        })
      }
      
    </div>
  )
}

export default Result

