import styles from "./RecipeList.module.css";
import RecipeCard from "@/components/RecipeCard/RecipeCard";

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
