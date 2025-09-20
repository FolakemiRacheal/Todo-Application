import { useEffect, useState, useRef } from "react";
import "./Css/Todo.css";
import TodoList from "./TodoList";

let count = 0;

const Todo = () => {
  const [todos, setTodos] = useState([]);
  const inputRef = useRef(null);

  const add = () => {
    if (inputRef.current.value.trim() === "") return;

    const newTodos = [
      ...todos,
      { no: count++, text: inputRef.current.value, display: "" },
    ];
    setTodos(newTodos);
    inputRef.current.value = "";
    localStorage.setItem("todos_count", count);
  };

  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(savedTodos);
    count = parseInt(localStorage.getItem("todos_count") || "0", 10);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="todo">
      <div className="todo-header">Todo List</div>
      <div className="todo-add">
        <input
          ref={inputRef}
          type="text"
          placeholder="Add your task"
          className="todo-input"
        />
        <div onClick={add} className="todo-add-btn">
          Add
        </div>
      </div>
      <div className="todo-list">
        {todos.map((item, index) => (
          <TodoList
            key={index}
            setTodos={setTodos}
            no={item.no}
            display={item.display}
            text={item.text}
          />
        ))}
      </div>
    </div>
  );
};

export default Todo;
