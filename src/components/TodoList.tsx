import React from 'react';
import { useAppSelector } from '../hooks/redux';
import TodoItem from './TodoItem';
import './TodoList.css';

const TodoList: React.FC = () => {
  const { todos, filter } = useAppSelector(state => state.todos);

  const getFilteredTodos = () => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  };

  const filteredTodos = getFilteredTodos();

  if (todos.length === 0) {
    return (
      <div className="todo-list empty">
        <p>Нет задач. Добавьте новую задачу!</p>
      </div>
    );
  }

  if (filteredTodos.length === 0) {
    return (
      <div className="todo-list empty">
        <p>
          {filter === 'active' && 'Нет активных задач'}
          {filter === 'completed' && 'Нет выполненных задач'}
        </p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
