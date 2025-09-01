import React, { useState, useRef, useEffect } from 'react';
import { useAppDispatch } from '../hooks/redux';
import { toggleTodo, deleteTodo, editTodo } from '../store/todoSlice';
import { Todo } from '../types/todo';
import './TodoItem.css';

interface TodoItemProps {
  todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
  };

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id));
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editText.trim()) {
      dispatch(editTodo({ id: todo.id, text: editText }));
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-item-content" onClick={handleToggle}>
        <button
          className={`todo-checkbox ${todo.completed ? 'checked' : ''}`}
          aria-label={todo.completed ? 'Отметить как невыполненную' : 'Отметить как выполненную'}
        >
          {todo.completed && <span className="checkmark">✓</span>}
        </button>
        
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyPress}
            className="todo-edit-input"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span 
            className="todo-text"
            onDoubleClick={(e) => {
              e.stopPropagation();
              handleEdit();
            }}
          >
            {todo.text}
          </span>
        )}
        
        <button
          className="todo-delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            handleDelete();
          }}
          aria-label="Удалить задачу"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
