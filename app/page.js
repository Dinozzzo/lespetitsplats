import styles from "./page.module.css";
import Header from "@/components/Header/Header";
import SearchBar from "@/components/SearchBar/SearchBar";
import RecipeList from "@/components/RecipeList/RecipeList";
import Dropdown from "@/components/Dropdown/Dropdown";
import recipes from "@/data/recipes.json";

export default function Home() {
  return (
    <>
      <Header>
        <h1 className={styles.title}>
          Découvrez nos recettes <br />
          du quotidien, simples et délicieuses
        </h1>
        <SearchBar />
      </Header>
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.filters}>
            <div className={styles.dropdowns}>
              <Dropdown label="Ingrédients" />
              <Dropdown label="Appareils" />
              <Dropdown label="Ustensiles" />
            </div>
            <p className={styles.count}>
              {recipes.length} {recipes.length <= 1 ? "recette" : "recettes"}
            </p>
          </div>
          <RecipeList recipes={recipes} />
        </div>
      </main>
    </>
  );
}
