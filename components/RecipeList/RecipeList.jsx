import styles from "./RecipeList.module.css";
import RecipeCard from "../RecipeCard/RecipeCard";

export default function RecipeList() {
  return (
    <ul className={styles.list}>
      <li>
        <RecipeCard />
      </li>
      <li>
        <RecipeCard />
      </li>
      <li>
        <RecipeCard />
      </li>
      <li>
        <RecipeCard />
      </li>
      <li>
        <RecipeCard />
      </li>
      <li>
        <RecipeCard />
      </li>
    </ul>
  );
}
