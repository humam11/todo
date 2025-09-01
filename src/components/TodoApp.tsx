import React from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import TodoFooter from './TodoFooter';
import './TodoApp.css';

const TodoApp: React.FC = () => {
  return (
    <div className="todo-app">
      <div className="todo-container">
        <h1 className="todo-title">todos</h1>
        <div className="todo-content">
          <TodoInput />
          <TodoList />
          <TodoFooter />
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
