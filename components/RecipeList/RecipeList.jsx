import styles from "./RecipeList.module.css";
import RecipeCard from "@/components/RecipeCard/RecipeCard";

// Grille des recettes : reçoit la liste à afficher, sans savoir si elle est filtrée
export default function RecipeList({ recipes }) {
  return (
    <ul className={styles.list}>
      {recipes.map((recipe) => (
        <li key={recipe.id}>
          <RecipeCard recipe={recipe} />
        </li>
      ))}
    </ul>
  );
}
