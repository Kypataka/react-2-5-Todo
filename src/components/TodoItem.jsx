import { useState } from 'react';
import styles from '../styles/TodoItem.module.css';

export const TodoItem = ({ todo, onDeleted, onUpdated }) => {
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const updateTodo = (id, newTitle) => {
    fetch(`http://localhost:3001/todos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle })
    })
      .then(() => {
        onUpdated();
        setEditingId(null);
      });
  };

  const deleteTodo = (id) => {
    fetch(`http://localhost:3001/todos/${id}`, {
      method: 'DELETE'
    }).then(() => onDeleted());
  };

  return (
    <div className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}>
      {editingId === todo.id ? (
        <div className={styles.editMode}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && updateTodo(todo.id, editText)}
            className={styles.editInput}
            autoFocus
          />
          <button
            onClick={() => updateTodo(todo.id, editText)}
            className={styles.saveButton}
          >
            ✓
          </button>
          <button
            onClick={() => setEditingId(null)}
            className={styles.cancelButton}
          >
            ✕
          </button>
        </div>
      ) : (
        <div className={styles.viewMode}>
          <span>{todo.title}</span>
          <div className={styles.todoActions}>
            <button
              onClick={() => {
                setEditingId(todo.id);
                setEditText(todo.title);
              }}
              className={styles.editButton}
            >
              ✎
            </button>
            <button
              onClick={() => deleteTodo(todo.id)}
              className={styles.deleteButton}
            >
              🗑
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
