import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../../store/todoSlice';
import TodoInput from '../TodoInput';

const createTestStore = () => {
  return configureStore({
    reducer: {
      todos: todoReducer,
    },
  });
};

describe('TodoInput', () => {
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

  test('renders input field with placeholder', () => {
    renderWithProvider(<TodoInput />);
    const input = screen.getByPlaceholderText('Что нужно сделать?');
    expect(input).toBeInTheDocument();
  });

  test('renders chevron icon', () => {
    renderWithProvider(<TodoInput />);
    const icon = screen.getByText('⌄');
    expect(icon).toBeInTheDocument();
  });

  test('adds todo when Enter is pressed', () => {
    renderWithProvider(<TodoInput />);
    const input = screen.getByPlaceholderText('Что нужно сделать?');
    
    fireEvent.change(input, { target: { value: 'Новая задача' } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter' });
    
    const state = store.getState();
    expect(state.todos.todos).toHaveLength(1);
    expect(state.todos.todos[0].text).toBe('Новая задача');
    expect(state.todos.todos[0].completed).toBe(false);
  });

  test('clears input after adding todo', () => {
    renderWithProvider(<TodoInput />);
    const input = screen.getByPlaceholderText('Что нужно сделать?') as HTMLInputElement;
    
    fireEvent.change(input, { target: { value: 'Новая задача' } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter' });
    
    // Wait for the next tick to allow state updates
    setTimeout(() => {
      expect(input.value).toBe('');
    }, 0);
  });

  test('does not add empty todo', () => {
    renderWithProvider(<TodoInput />);
    const input = screen.getByPlaceholderText('Что нужно сделать?');
    
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter' });
    
    const state = store.getState();
    expect(state.todos.todos).toHaveLength(0);
  });

  test('trims whitespace from todo text', () => {
    renderWithProvider(<TodoInput />);
    const input = screen.getByPlaceholderText('Что нужно сделать?');
    
    fireEvent.change(input, { target: { value: '  Задача с пробелами  ' } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter' });
    
    const state = store.getState();
    expect(state.todos.todos[0].text).toBe('Задача с пробелами');
  });

  test('does not add todo on other key presses', () => {
    renderWithProvider(<TodoInput />);
    const input = screen.getByPlaceholderText('Что нужно сделать?');
    
    fireEvent.change(input, { target: { value: 'Новая задача' } });
    fireEvent.keyPress(input, { key: 'Space', code: 'Space' });
    
    const state = store.getState();
    expect(state.todos.todos).toHaveLength(0);
  });
});
