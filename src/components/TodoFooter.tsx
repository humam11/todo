import React from 'react';
import { useAppSelector, useAppDispatch } from '../hooks/redux';
import { setFilter, clearCompleted } from '../store/todoSlice';
import { FilterType } from '../types/todo';
import './TodoFooter.css';

const TodoFooter: React.FC = () => {
  const { todos, filter } = useAppSelector(state => state.todos);
  const dispatch = useAppDispatch();

  const activeTodosCount = todos.filter(todo => !todo.completed).length;
  const completedTodosCount = todos.filter(todo => todo.completed).length;

  const handleFilterChange = (newFilter: FilterType) => {
    dispatch(setFilter(newFilter));
  };

  const handleClearCompleted = () => {
    dispatch(clearCompleted());
  };

  if (todos.length === 0) {
    return null;
  }

  return (
    <div className="todo-footer">
      <div className="todo-footer-content">
        <span className="todo-count">
          {activeTodosCount} {activeTodosCount === 1 ? 'задача' : 'задачи'} осталось
        </span>
        
        <div className="todo-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterChange('all')}
          >
            Все
          </button>
          <button
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => handleFilterChange('active')}
          >
            Активные
          </button>
          <button
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => handleFilterChange('completed')}
          >
            Выполненные
          </button>
        </div>
        
        {completedTodosCount > 0 && (
          <button
            className="clear-completed-btn"
            onClick={handleClearCompleted}
          >
            Очистить выполненные
          </button>
        )}
      </div>
    </div>
  );
};

export default TodoFooter;
