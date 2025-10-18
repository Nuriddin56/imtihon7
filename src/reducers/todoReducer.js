import { createReducer } from "@reduxjs/toolkit";
import { addTodo, editTodo, deleteTodo } from "../actions";

const initialState = {
  todos: [],
};

const todoReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(addTodo, (state, action) => {
      state.todos.push({
        id: Date.now(),
        name: action.payload,
      });
    })
    .addCase(editTodo, (state, action) => {
      const { id, name } = action.payload;
      const todo = state.todos.find((t) => t.id === id);
      if (todo) todo.name = name;
    })
    .addCase(deleteTodo, (state, action) => {
      state.todos = state.todos.filter((t) => t.id !== action.payload);
    });
});

export default todoReducer;
