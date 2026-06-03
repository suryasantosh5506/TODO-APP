import React, { useContext, useState } from "react";
import TODOContext from "../Contexts/TODOContext";

const TodoForm = () => {
  const [todo, setTodo] = useState("");
  const { addTodo } = useContext(TODOContext);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!todo) return;
    addTodo({ todo, completed: false });
    setTodo("");
  };

  return (
    <form onSubmit={submitHandler} className="flex gap-2">
      <input
        type="text"
        placeholder="Write a todo..."
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        className="flex-1 px-4 py-2 rounded-lg border border-gray-600 bg-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        type="submit"
        className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition"
      >
        Add
      </button>
    </form>
  );
};

export default TodoForm;
