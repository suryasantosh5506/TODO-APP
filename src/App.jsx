import React, { useEffect } from "react";
import { useContext } from "react";
import TODOContext from "./Contexts/TODOContext";
import TodoForm from "./Components/TodoForm";
import TodoItem from "./Components/TodoItem";

const App = () => {
  const { todos, setTodos, addTodo, updateTodo, deleteTodo, toggleCompleted } =
    useContext(TODOContext);

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"));
    if (todos) {
      setTodos(todos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div className="min-h-screen bg-gray-900 py-10">
      <div className="w-full max-w-2xl mx-auto bg-gray-800 rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-bold text-center text-white mb-6">
          Todo App
        </h1>

        <TodoForm />

        <div className="mt-6 space-y-3">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
