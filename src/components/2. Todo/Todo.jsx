import React from 'react'
import { useState } from 'react'
import './style.css'
const Todo = () => {
    const [todos, setTodos] = React.useState([]);
    const [newTodo, setNewTodo] = React.useState("");
    const addTodos = () => {
        if(newTodo.trim() !== "") {
            setTodos([...todos, newTodo]);
            setNewTodo("");
        }}
    
    const removeTodo = (index) => {
        console.log("Hi removal")
        console.log(index);
        const newTodos = todos.filter((todo, idx) => idx !== index);
        setTodos(newTodos);
        console.log(todos);
    }
  return (
    <div>
        <div className="container">
            <h1>Todo List</h1>
            <input type="text" placeholder='Add a todo' value={newTodo} onChange={e => setNewTodo(e.target.value)}/>
            <button onClick={addTodos}>Add Todo</button>
        
        <ul className="todo-list">
            {todos.map((todo, index) => (
                <li key={index}>
                    {todo}
                    <button className="close" onClick={() => removeTodo(index)}>-</button>
                </li>
            ))}
        </ul>
       
        </div>
    </div>
  )
}

export default Todo
