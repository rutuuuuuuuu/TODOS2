"use client";
import { useEffect, useState } from "react";

export const TestPage = () => {
  const [inputValue, setInputValue] = useState("");
  const [name, setName] = useState("");

  const getInputValue = (event) => {
    setInputValue(event.target.value);
  };

  const handleClick = () => {
    setName(inputValue);
    localStorage.setItem("name", inputValue);
    setInputValue("");
  };

  useEffect(() => {
    setName(localStorage.getItem("name"));
  }, []);

  return (
    <div className="text-black">
      <input placeholder="NER" onChange={getInputValue} type="text" />
      <button onClick={handleClick} className="bg-amber-200">
        ADD
      </button>
      <h1>TANII NER : {name}</h1>
    </div>
  );
};
