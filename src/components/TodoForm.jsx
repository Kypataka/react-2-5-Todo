import { useState } from 'react';
import styles from '../styles/TodoForm.module.css';

export const TodoForm = ({ onTodoAdded }) => {
  const [newTodo, setNewTodo] = useState('');

  const addTodo = () => {
    if (!newTodo.trim()) return;

    fetch('http://localhost:3001/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newTodo,
        completed: false
      })
    })
      .then(() => {
        onTodoAdded();
        setNewTodo('');
      });
  };

  return (
    <div className={styles.addTodo}>
      <input
        type="text"
        placeholder="Новое дело..."
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        className={styles.todoInput}
      />
      <button onClick={addTodo} className={styles.addButton}>
        Добавить
      </button>
    </div>
  );
};
