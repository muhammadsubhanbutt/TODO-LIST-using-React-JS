import React from "react";
import { useState } from "react";

function TodoForm({ addTodo }) {
  const [todo, setTodo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(todo);
    setTodo("");
  };
  return (
    <div className="todoForm"  style={{ marginTop: '15px', width: '100%', textAlign:'center'}}>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={todo}
          placeholder="Enter the todo"
          className="input"
          onChange={(e) => setTodo(e.target.value)}
          style={{ 
            width: '82%',
            height:'40px',
            padding: '5px',
            fontSize:'18px',
           outline:'none',
           backgroundColor:'lightgray'
           }}
        />

        <button type="submit"
        style={{ 
           height:'40px',
            padding: '5px',
            width:'70px',
            marginLeft:'20px',
            cursor:'pointer',
            fontSize:'16px',
            border:'none',
            borderRadius:'5px',
            backgroundColor:'crimson',
            color:'white'
            
         }}
        >Add</button>
      </form>
    </div>
  );
}

export default TodoForm;
