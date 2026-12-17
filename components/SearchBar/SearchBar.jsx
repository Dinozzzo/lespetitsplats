import styles from "./SearchBar.module.css";

// Barre de recherche principale : champ contrôlé, le texte est stocké dans le parent (RecipeExplorer)
export default function SearchBar({ value, onChange }) {
  // preventDefault : Entrée ne recharge pas la page, la recherche se fait pendant la frappe
  return (
    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
      <input
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type="text"
        placeholder="Rechercher une recette, un ingrédient,..."
        aria-label="Rechercher une recette ou un ingrédient"
      />
      <button className={styles.button} type="submit" aria-label="Lancer la recherche">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle cx="10" cy="10" r="9.5" stroke="currentColor" />
          <line x1="18.3536" y1="18.6464" x2="27.3536" y2="27.6464" stroke="currentColor" />
        </svg>
      </button>
    </form>
  );
}
