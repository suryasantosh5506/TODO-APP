import React, { useState } from "react";
import TODOContext from "./TODOContext";

const TODOContextProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prev) =>
      prev.map((t) => {
        return t.id === id ? todo : t;
      }),
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => {
      return prev.filter((t) => {
        return t.id !== id;
      });
    });
  };

  const toggleCompleted = (id) => {
    setTodos((prev) => {
      return prev.map((t) => {
        return t.id === id ? { ...t, completed: !t.completed } : t;
      });
    });
  };
  return (
    <TODOContext.Provider
      value={{
        todos,
        setTodos,
        addTodo,
        updateTodo,
        deleteTodo,
        toggleCompleted,
      }}
    >
      {children}
    </TODOContext.Provider>
  );
};

export default TODOContextProvider;
