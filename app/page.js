import styles from "./page.module.css";
import Header from "@/components/Header/Header";
import SearchBar from "@/components/SearchBar/SearchBar";
import RecipeList from "@/components/RecipeList/RecipeList";
import Dropdown from "@/components/Dropdown/Dropdown";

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
            <p className={styles.count}>50 recettes</p>
          </div>
          <RecipeList />
        </div>
      </main>
    </>
  );
}
