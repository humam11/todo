import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TodoState, Todo, FilterType } from '../types/todo';

// Load todos from localStorage
const loadTodosFromStorage = (): Todo[] => {
  try {
    const stored = localStorage.getItem('todos');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading todos from localStorage:', error);
    return [];
  }
};

// Save todos to localStorage
const saveTodosToStorage = (todos: Todo[]): void => {
  try {
    localStorage.setItem('todos', JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving todos to localStorage:', error);
  }
};

const initialState: TodoState = {
  todos: loadTodosFromStorage(),
  filter: 'all'
};

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      const newTodo: Todo = {
        id: Date.now().toString(),
        text: action.payload.trim(),
        completed: false,
        createdAt: Date.now()
      };
      state.todos.push(newTodo);
      saveTodosToStorage(state.todos);
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.todos.find(t => t.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
        saveTodosToStorage(state.todos);
      }
    },
    deleteTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter(t => t.id !== action.payload);
      saveTodosToStorage(state.todos);
    },
    clearCompleted: (state) => {
      state.todos = state.todos.filter(t => !t.completed);
      saveTodosToStorage(state.todos);
    },
    setFilter: (state, action: PayloadAction<FilterType>) => {
      state.filter = action.payload;
    },
    editTodo: (state, action: PayloadAction<{ id: string; text: string }>) => {
      const todo = state.todos.find(t => t.id === action.payload.id);
      if (todo) {
        todo.text = action.payload.text.trim();
        saveTodosToStorage(state.todos);
      }
    }
  }
});

export const { 
  addTodo, 
  toggleTodo, 
  deleteTodo, 
  clearCompleted, 
  setFilter, 
  editTodo 
} = todoSlice.actions;

export default todoSlice.reducer;
