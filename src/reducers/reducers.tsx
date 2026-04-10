import { createSlice } from "@reduxjs/toolkit";
const todoSlice = createSlice({
  // Name the slice (reducer)
  name: "todos",

  //Set the initial state
  initialState: {
    allTodos: [] as { id: string; todo: string }[],
  },

   // Add reducer actions to this object
  reducers: {
    addTodo: (state, action) => {
      state.allTodos = [...state.allTodos, action.payload];
    },
    deleteTodo: (state, action) => {
      state.allTodos = state.allTodos.filter(
        (item) => item.id !== action.payload.id
      );
    },
    editTodo: (state, action) => {
      state.allTodos = state.allTodos.filter((item) =>
        item.id === action.payload.id ? (item.todo = action.payload.todo) : item
      );
    },
  },
});

export const { addTodo, deleteTodo, editTodo } = todoSlice.actions;  //export as action creators.
export const todos = todoSlice.reducer;  //export as reducer
