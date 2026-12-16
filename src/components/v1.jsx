"use client";

import { useState } from "react";

export const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const addTodos = () => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        name: text,
        isCompleted: false,
      },
    ]);
    setText("");
  };

  const deleteButton = (id) => {
    const shineTodo = todos.filter((todo) => todo.id !== id);
    setTodos(shineTodo);
  };

  return (
    <div className="text-black">
      <input
        onChange={(event) => {
          setText(event.target.value);
        }}
        value={text}
        placeholder="YM BICH"
        type="text"
      />
      <button onClick={addTodos}>ADD</button>
      {todos.map((todo) => {
        return (
          <div key={todo.id}>
            {todo.name}
            <button onClick={() => deleteButton(todo.id)}>DELETE</button>
          </div>
        );
      })}
    </div>
  );
};
