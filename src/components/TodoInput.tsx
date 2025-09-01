import React, { useState, KeyboardEvent } from 'react';
import { useAppDispatch } from '../hooks/redux';
import { addTodo } from '../store/todoSlice';
import './TodoInput.css';

const TodoInput: React.FC = () => {
  const [text, setText] = useState('');
  const dispatch = useAppDispatch();

  const handleSubmit = () => {
    if (text.trim()) {
      dispatch(addTodo(text));
      setText('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="todo-input">
      <div className="todo-input-container">
        <span className="todo-input-icon">⌄</span>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Что нужно сделать?"
          className="todo-input-field"
        />
      </div>
    </div>
  );
};

export default TodoInput;
