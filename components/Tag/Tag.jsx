import styles from "./Tag.module.css";

// Tag d'un filtre sélectionné : la suppression est gérée par le parent via onRemove
export default function Tag({ label, onRemove }) {
  return (
    <span className={styles.tag}>
      {label}
      <button className={styles.remove} type="button" onClick={onRemove} aria-label={`Retirer le filtre ${label}`}>
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
          <path d="M1 1L12 12M12 1L1 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </span>
  );
}
