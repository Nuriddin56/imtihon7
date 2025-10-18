import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, editTodo, deleteTodo } from "../actions";
import { ImCheckmark } from "react-icons/im";

const TodoList = () => {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todo.todos);
  const [newTodo, setNewTodo] = useState("");

  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos && savedTodos.length > 0) {
      savedTodos.forEach((todo) => dispatch(addTodo(todo.name)));
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = () => {
    if (!newTodo.trim()) return;
    dispatch(addTodo(newTodo));
    setNewTodo("");
  };

  const handleEditTodo = (id) => {
    const newName = prompt("Yangi nom kiriting:");
    if (newName) dispatch(editTodo({ id, name: newName }));
  };

  const handleDeleteTodo = (id) => {
    dispatch(deleteTodo(id));
  };

  return (
    <div className="p-4 max-w-md mx-auto bg-white shadow rounded">
      <h1 className="text-xl font-bold mb-3">Todo List</h1>
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Yangi todo..."
          className="border p-2 flex-1 rounded"
        />
        <button
          onClick={handleAddTodo}
          className="bg-blue-600 text-white px-4 rounded"
        >
          <ImCheckmark />
        </button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center border-b py-1"
          >
            <span>{todo.name}</span>
            <div className="flex gap-2">
              <button
                onClick={() => handleEditTodo(todo.id)}
                className="text-blue-600"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                className="text-red-600"
              >
                Del
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
