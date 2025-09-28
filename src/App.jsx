import { useState, useEffect } from 'react';
import { TodoList, TodoForm, Search, SortButton } from './components';
import styles from './styles/App.module.css';

export const App = () => {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState('');
  const [sortByAlpha, setSortByAlpha] = useState(false);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = () => {
    fetch('http://localhost:3001/todos')
      .then(response => response.json())
      .then(data => setTodos(data));
  };

  return (
    <div className={styles.todoContainer}>
      <h1 className={styles.todoTitle}>Список дел</h1>

      <Search search={search} setSearch={setSearch} />
      <TodoForm onTodoAdded={fetchTodos} />
      <SortButton sortByAlpha={sortByAlpha} setSortByAlpha={setSortByAlpha} />

      <TodoList
        todos={todos}
        search={search}
        sortByAlpha={sortByAlpha}
        onTodoDeleted={fetchTodos}
        onTodoUpdated={fetchTodos}
      />
    </div>
  );
};
