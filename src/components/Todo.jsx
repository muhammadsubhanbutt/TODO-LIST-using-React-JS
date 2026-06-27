import React from "react";

function Todo({ task, editTodo, deleteTodo, toggleComplete, isCompleted }) {
  return (
    <>
      <div className="todo" 
      style={{ display:'flex' ,
               width:'100%',
               justifyContent:'space-between',
               padding:'10px ',
               backgroundColor:'darkgrey',
               marginTop:'10px',
               height:'50px'
      }}
      >
        <p
          onClick={toggleComplete}
          style={{
            textDecoration: isCompleted ? "line-through" : "none",
            cursor: "pointer",
            fontSize:'20px'

          }}
        >
          {task}
        </p>
        <div className="btns">
        <button onClick={editTodo}style={{ 
          height:'30px',
            padding: '5px',
            width:'70px',
            cursor:'pointer',
            fontSize:'16px',
            border:'none',
            borderRadius:'5px',
            backgroundColor:'blue',
            color:'white'

         }}>Edit</button>
        <button onClick={deleteTodo}
        style={{ 
          height:'30px',
            padding: '5px',
            width:'70px',
            marginLeft:'10px',
            cursor:'pointer',
            fontSize:'16px',
            border:'none',
            borderRadius:'5px',
            backgroundColor:'crimson',
            color:'white'
         }}
        >Delete</button>
        </div>
      </div>
    </>
  );
}

export default Todo;
