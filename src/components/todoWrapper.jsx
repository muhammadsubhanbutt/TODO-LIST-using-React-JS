import React from "react";
import { useState } from "react";
import TodoForm from "./todoForm";
import Todo from "./Todo";
import EditForm from "./EditForm";
function TodoWrapper() {
  const [todos, setTodos] = useState([]);

  const addTodos = (todo) => {
    console.log(todo);
    if (todo) {
      setTodos([
        ...todos,
        { text: todo, isCompleted: false, isEditing: false },
      ]);
    }
  };
  const editTodo = (index) => {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, isEditing: !todo.isEditing } : todo,
      ),
    );
  };
  const editTask = (val, index) => {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, text: val, isEditing: !todo.isEditing } : todo,
      ),
    );
  };
  const deleteTodo = (index) => {
    setTodos(todos.filter((val, id) => id !== index));
  };
  const toggleComplete = (index) => {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, isCompleted: !todo.isCompleted } : todo,
      ),
    );
    console.log(todos);
  };
  return (
    <div className="container">
      <h2>TODO LIST</h2>
      <TodoForm addTodo={addTodos} />
      <div className="todos">
        {/* /* To Do Container*/}
        <ul>
          {todos.map((todo, index) =>
            todo.isEditing ? (
              <EditForm task={todo} editTask={editTask} index={index} />
            ) : (
              <Todo
                task={todo.text}
                idx={index}
                deleteTodo={() => deleteTodo(index)}
                editTodo={() => editTodo(index)}
                toggleComplete={() => toggleComplete(index)}
                isCompleted={todo.isCompleted}
              />
            ),
          )}
        </ul>
      </div>
    </div>
  );
}

export default TodoWrapper;
