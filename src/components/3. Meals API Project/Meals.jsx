import React from 'react'
import './style.css'
import { useEffect } from 'react';
import axios from 'axios';
const Meals = () => {
    const [items, setItems] = React.useState([]);

    useEffect(() => {
        axios.get('https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood')
        .then(response => {
            console.log("Fetched data successfully");
            console.log(response.data.meals);
            setItems(response.data.meals);
            
        })
        .catch(error => {
            console.error('Error fetching data:', error);
        });
    }, []);
  return (
    <div className="meals-container">
        {items && items.map(item => (
            <div key={item.idMeal} className="card">
                <img src={item.strMealThumb} alt={item.strMeal} />
                <section className="content">
                    <h3>{item.strMeal}</h3>
                    <button>Order Now</button>
                </section>
                
            </div>
        ))}
    </div>
  )
}

export default Meals
