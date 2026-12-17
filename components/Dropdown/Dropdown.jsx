import styles from "./Dropdown.module.css";

export default function Dropdown({ label = "Ingrédients" }) {
  return (
    <button className={styles.button} type="button" aria-expanded="false">
      {label}
      <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M0.5 0.5L7 6.5L13.5 0.5" strokeLinecap="round" stroke="currentColor" />
      </svg>
    </button>
  );
}
