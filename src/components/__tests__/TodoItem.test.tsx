import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../../store/todoSlice';
import TodoItem from '../TodoItem';
import { Todo } from '../../types/todo';

const createTestStore = () => {
  return configureStore({
    reducer: {
      todos: todoReducer,
    },
  });
};

describe('TodoItem', () => {
  let store: ReturnType<typeof createTestStore>;

  beforeEach(() => {
    store = createTestStore();
  });

  const renderWithProvider = (component: React.ReactElement) => {
    return render(
      <Provider store={store}>
        {component}
      </Provider>
    );
  };

  const createMockTodo = (overrides: Partial<Todo> = {}): Todo => ({
    id: '1',
    text: 'Тестовая задача',
    completed: false,
    createdAt: Date.now(),
    ...overrides,
  });

  test('renders todo text', () => {
    const todo = createMockTodo();
    renderWithProvider(<TodoItem todo={todo} />);
    expect(screen.getByText('Тестовая задача')).toBeInTheDocument();
  });

  test('renders unchecked checkbox for incomplete todo', () => {
    const todo = createMockTodo({ completed: false });
    renderWithProvider(<TodoItem todo={todo} />);
    const checkbox = screen.getByLabelText('Отметить как выполненную');
    expect(checkbox).not.toHaveClass('checked');
  });

  test('renders checked checkbox for completed todo', () => {
    const todo = createMockTodo({ completed: true });
    renderWithProvider(<TodoItem todo={todo} />);
    const checkbox = screen.getByLabelText('Отметить как невыполненную');
    expect(checkbox).toHaveClass('checked');
    expect(screen.getByText('✓')).toBeInTheDocument();
  });

  test('toggles todo completion when checkbox is clicked', () => {
    const todo = createMockTodo({ completed: false });
    renderWithProvider(<TodoItem todo={todo} />);
    
    // Add todo to store first
    store.dispatch({ type: 'todos/addTodo', payload: todo.text });
    
    const checkbox = screen.getByLabelText('Отметить как выполненную');
    fireEvent.click(checkbox);
    
    const state = store.getState();
    const updatedTodo = state.todos.todos.find(t => t.id === todo.id);
    expect(updatedTodo?.completed).toBe(true);
  });

  test('deletes todo when delete button is clicked', () => {
    const todo = createMockTodo();
    renderWithProvider(<TodoItem todo={todo} />);
    
    // Add todo to store first
    store.dispatch({ type: 'todos/addTodo', payload: todo.text });
    
    const deleteButton = screen.getByLabelText('Удалить задачу');
    fireEvent.click(deleteButton);
    
    const state = store.getState();
    expect(state.todos.todos).toHaveLength(0);
  });

  test('enters edit mode on double click', () => {
    const todo = createMockTodo();
    renderWithProvider(<TodoItem todo={todo} />);
    
    const todoText = screen.getByText('Тестовая задача');
    fireEvent.doubleClick(todoText);
    
    const editInput = screen.getByDisplayValue('Тестовая задача');
    expect(editInput).toBeInTheDocument();
  });

  test('saves edited todo on Enter key', () => {
    const todo = createMockTodo();
    renderWithProvider(<TodoItem todo={todo} />);
    
    // Add todo to store first
    store.dispatch({ type: 'todos/addTodo', payload: todo.text });
    
    const todoText = screen.getByText('Тестовая задача');
    fireEvent.doubleClick(todoText);
    
    const editInput = screen.getByDisplayValue('Тестовая задача');
    fireEvent.change(editInput, { target: { value: 'Отредактированная задача' } });
    fireEvent.keyDown(editInput, { key: 'Enter' });
    
    expect(screen.getByText('Отредактированная задача')).toBeInTheDocument();
  });

  test('cancels edit on Escape key', () => {
    const todo = createMockTodo();
    renderWithProvider(<TodoItem todo={todo} />);
    
    const todoText = screen.getByText('Тестовая задача');
    fireEvent.doubleClick(todoText);
    
    const editInput = screen.getByDisplayValue('Тестовая задача');
    fireEvent.change(editInput, { target: { value: 'Новый текст' } });
    fireEvent.keyDown(editInput, { key: 'Escape' });
    
    expect(screen.getByText('Тестовая задача')).toBeInTheDocument();
    expect(screen.queryByDisplayValue('Новый текст')).not.toBeInTheDocument();
  });

  test('applies completed styling for completed todo', () => {
    const todo = createMockTodo({ completed: true });
    renderWithProvider(<TodoItem todo={todo} />);
    
    const todoItem = screen.getByText('Тестовая задача').closest('.todo-item');
    expect(todoItem).toHaveClass('completed');
  });

  test('does not save empty todo text', () => {
    const todo = createMockTodo();
    renderWithProvider(<TodoItem todo={todo} />);
    
    // Add todo to store first
    store.dispatch({ type: 'todos/addTodo', payload: todo.text });
    
    const todoText = screen.getByText('Тестовая задача');
    fireEvent.doubleClick(todoText);
    
    const editInput = screen.getByDisplayValue('Тестовая задача');
    fireEvent.change(editInput, { target: { value: '   ' } });
    fireEvent.keyDown(editInput, { key: 'Enter' });
    
    // Should still show original text
    expect(screen.getByText('Тестовая задача')).toBeInTheDocument();
  });
});
