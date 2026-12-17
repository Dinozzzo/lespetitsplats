import styles from "./SearchBar.module.css";

// Barre de recherche principale (logique de recherche à venir)
export default function SearchBar() {
  return (
    <form className={styles.form}>
      <input className={styles.input} type="search" placeholder="Rechercher une recette, un ingrédient,..." aria-label="Rechercher une recette ou un ingrédient" />
      <button className={styles.button} type="submit" aria-label="Lancer la recherche">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="10" cy="10" r="9.5" stroke="currentColor" />
          <line x1="18.3536" y1="18.6464" x2="27.3536" y2="27.6464" stroke="currentColor" />
        </svg>
      </button>
    </form>
  );
}
