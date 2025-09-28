import styles from '../styles/SortButton.module.css';

export const SortButton = ({ sortByAlpha, setSortByAlpha }) => {
  return (
    <div className={styles.sortSection}>
      <button
        onClick={() => setSortByAlpha(!sortByAlpha)}
        className={`${styles.sortButton} ${sortByAlpha ? styles.active : ''}`}
      >
        {sortByAlpha ? 'Сортировка по алфавиту ✓' : 'Сортировка по алфавиту'}
      </button>
    </div>
  );
};
