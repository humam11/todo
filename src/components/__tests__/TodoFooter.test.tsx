import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../../store/todoSlice';
import TodoFooter from '../TodoFooter';

const createTestStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      todos: todoReducer,
    },
    preloadedState: {
      todos: {
        todos: [],
        filter: 'all',
        ...initialState,
      },
    },
  });
};

describe('TodoFooter', () => {
  const renderWithProvider = (component: React.ReactElement, initialState = {}) => {
    const store = createTestStore(initialState);
    return render(
      <Provider store={store}>
        {component}
      </Provider>
    );
  };

  test('does not render when no todos exist', () => {
    renderWithProvider(<TodoFooter />);
    expect(screen.queryByText(/осталось/)).not.toBeInTheDocument();
  });

  test('shows correct count for active todos', () => {
    const initialState = {
      todos: [
        { id: '1', text: 'Задача 1', completed: false, createdAt: Date.now() },
        { id: '2', text: 'Задача 2', completed: true, createdAt: Date.now() },
        { id: '3', text: 'Задача 3', completed: false, createdAt: Date.now() },
      ],
    };
    
    renderWithProvider(<TodoFooter />, initialState);
    expect(screen.getByText('2 задачи осталось')).toBeInTheDocument();
  });

  test('shows singular form for one active todo', () => {
    const initialState = {
      todos: [
        { id: '1', text: 'Задача 1', completed: false, createdAt: Date.now() },
        { id: '2', text: 'Задача 2', completed: true, createdAt: Date.now() },
      ],
    };
    
    renderWithProvider(<TodoFooter />, initialState);
    expect(screen.getByText('1 задача осталось')).toBeInTheDocument();
  });

  test('renders all filter buttons', () => {
    const initialState = {
      todos: [
        { id: '1', text: 'Задача 1', completed: false, createdAt: Date.now() },
      ],
    };
    
    renderWithProvider(<TodoFooter />, initialState);
    expect(screen.getByText('Все')).toBeInTheDocument();
    expect(screen.getByText('Активные')).toBeInTheDocument();
    expect(screen.getByText('Выполненные')).toBeInTheDocument();
  });

  test('highlights active filter', () => {
    const initialState = {
      todos: [
        { id: '1', text: 'Задача 1', completed: false, createdAt: Date.now() },
      ],
      filter: 'active',
    };
    
    renderWithProvider(<TodoFooter />, initialState);
    const activeButton = screen.getByText('Активные');
    expect(activeButton).toHaveClass('active');
  });

  test('changes filter when button is clicked', () => {
    const initialState = {
      todos: [
        { id: '1', text: 'Задача 1', completed: false, createdAt: Date.now() },
      ],
      filter: 'all',
    };
    
    const store = createTestStore(initialState);
    render(
      <Provider store={store}>
        <TodoFooter />
      </Provider>
    );
    
    const completedButton = screen.getByText('Выполненные');
    fireEvent.click(completedButton);
    
    const state = store.getState();
    expect(state.todos.filter).toBe('completed');
  });

  test('shows clear completed button when completed todos exist', () => {
    const initialState = {
      todos: [
        { id: '1', text: 'Задача 1', completed: true, createdAt: Date.now() },
        { id: '2', text: 'Задача 2', completed: false, createdAt: Date.now() },
      ],
    };
    
    renderWithProvider(<TodoFooter />, initialState);
    expect(screen.getByText('Очистить выполненные')).toBeInTheDocument();
  });

  test('does not show clear completed button when no completed todos', () => {
    const initialState = {
      todos: [
        { id: '1', text: 'Задача 1', completed: false, createdAt: Date.now() },
        { id: '2', text: 'Задача 2', completed: false, createdAt: Date.now() },
      ],
    };
    
    renderWithProvider(<TodoFooter />, initialState);
    expect(screen.queryByText('Очистить выполненные')).not.toBeInTheDocument();
  });

  test('clears completed todos when button is clicked', () => {
    const initialState = {
      todos: [
        { id: '1', text: 'Задача 1', completed: true, createdAt: Date.now() },
        { id: '2', text: 'Задача 2', completed: false, createdAt: Date.now() },
        { id: '3', text: 'Задача 3', completed: true, createdAt: Date.now() },
      ],
    };
    
    const store = createTestStore(initialState);
    render(
      <Provider store={store}>
        <TodoFooter />
      </Provider>
    );
    
    const clearButton = screen.getByText('Очистить выполненные');
    fireEvent.click(clearButton);
    
    const state = store.getState();
    expect(state.todos.todos).toHaveLength(1);
    expect(state.todos.todos[0].completed).toBe(false);
  });
});
