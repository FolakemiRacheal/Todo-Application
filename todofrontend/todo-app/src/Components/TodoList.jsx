import React, { useState } from "react";
import "./Css/TodoList.css";
import tick from "./Assets/tick.png";
import not_tick from "./Assets/not_tick.png";
import cross from "./Assets/cross.png";
import editIcon from "./Assets/edit.png"; // 👈 add an edit icon image

const TodoList = ({ no, display, text, setTodos }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(text);

  // ✅ Delete todo
  const deleteTodo = (no) => {
    let data = JSON.parse(localStorage.getItem("todos")) || [];
    data = data.filter((todo) => todo.no !== no);
    setTodos(data);
    
  };

  // ✅ Toggle completed
  const toggle = (no) => {
    let data = JSON.parse(localStorage.getItem("todos")) || [];
    for (let i = 0; i < data.length; i++) {
      if (data[i].no === no) {
        data[i].display = data[i].display === "" ? "line-through" : "";
        break;
      }
    }
    setTodos(data);
  };

  // ✅ Save edited text
  const saveEdit = (no) => {
    let data = JSON.parse(localStorage.getItem("todos")) || [];
    for (let i = 0; i < data.length; i++) {
      if (data[i].no === no) {
        data[i].text = newText;
        break;
      }
    }
    setTodos(data);
    setIsEditing(false);
  };

  return (
    <div className="todoList">
      <div
        className={`todoList-container ${display}`}
        onClick={() => {
          if (!isEditing) toggle(no);
        }}
      >
        {display === "" ? (
          <img src={not_tick} alt="not done" />
        ) : (
          <img src={tick} alt="done" />
        )}

        {/* If editing, show input. Otherwise, show text */}
        {isEditing ? (
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onBlur={() => saveEdit(no)} // save when user clicks away
            onKeyDown={(e) => e.key === "Enter" && saveEdit(no)} // save when Enter is pressed
            autoFocus
          />
        ) : (
          <div className="todolists-text">{text}</div>
        )}
      </div>

      {/* ✅ Action buttons */}
      <img
        className="todoList-edit-icon"
        onClick={() => setIsEditing(true)}
        src={editIcon}
        alt="edit"
      />
      <img
        className="todoList-cross-icon"
        onClick={() => deleteTodo(no)}
        src={cross}
        alt="delete"
      />
    </div>
  );
};

export default TodoList;
