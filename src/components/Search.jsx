import styles from '../styles/Search.module.css';

export const Search = ({ search, setSearch }) => {
  return (
    <div className={styles.searchBox}>
      <input
        type="text"
        placeholder="Поиск дел..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles.searchInput}
      />
    </div>
  );
};
