"use client";

import { useState } from "react";

export const Christ = () => {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const addTodo = () => {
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
  console.log("TODOS", todos);
  return (
    <div className="text-black">
      <input
        onChange={(event) => {
          setText(event.target.value);
        }}
        value={text}
        type="text"
      />
      <button onClick={addTodo}>ADD</button>
      {todos.map((todo) => {
        return <div key={todo.id}>{todo.name}</div>;
      })}
    </div>
  );
};
