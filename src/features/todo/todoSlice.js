import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  { id: 1, description: 'Apprendre Redux', isDone: false },
  { id: 2, description: 'Créer une app ToDo', isDone: true },
];

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    },
    toggleTodo: (state, action) => {
      const todo = state.find((t) => t.id === action.payload);
      if (todo) todo.isDone = !todo.isDone;
    },
    editTodo: (state, action) => {
      const { id, description } = action.payload;
      const todo = state.find((t) => t.id === id);
      if (todo) todo.description = description;
    },
  },
});

export const { addTodo, toggleTodo, editTodo } = todoSlice.actions;
export default todoSlice.reducer;

