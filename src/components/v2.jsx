"use client";

import { useState } from "react";

export const Vee = () => {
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
        placeholder="AAA"
        type="text"
      />
      <button onClick={addTodo}>ADD</button>
      {todos.map((todo) => {
        return (
          <div key={todo.id}>
            <input type="checkbox" checked={todo.isCompleted} onChange={()=>}/>
            {todo.name}
            <button onClick={() => deleteButton(todo.id)}>DELEETEEE</button>
          </div>
        );
      })}
    </div>
  );
};
