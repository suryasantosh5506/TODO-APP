import React, { useContext, useState } from "react";
import TODOContext from "../Contexts/TODOContext";

const TodoItem = ({ todo }) => {
  const [isTodoEditable, setisTodoEditable] = useState(false);
  const [todoMsg, setTodoMsg] = useState(todo.todo);
  const { updateTodo, deleteTodo, toggleCompleted } = useContext(TODOContext);

  const editTodo = () => {
    updateTodo(todo.id, { ...todo, todo: todoMsg });
    setisTodoEditable(false);
  };

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-lg border ${
        todo.completed
          ? "bg-green-900/30 border-green-700"
          : "bg-gray-700 border-gray-600"
      }`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleCompleted(todo.id)}
        className="h-5 w-5 cursor-pointer"
      />

      <input
        type="text"
        value={todoMsg}
        readOnly={!isTodoEditable}
        onChange={(e) => setTodoMsg(e.target.value)}
        className={`flex-1 px-2 py-1 rounded outline-none ${
          isTodoEditable
            ? "bg-gray-600 text-white"
            : "bg-transparent text-white"
        } ${todo.completed ? "line-through text-gray-400" : ""}`}
      />

      <button
        onClick={() => {
          if (todo.completed) return;

          if (isTodoEditable) {
            editTodo();
          } else {
            setisTodoEditable(true);
          }
        }}
        className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded"
      >
        {isTodoEditable ? "Save" : "Edit"}
      </button>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded"
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;
