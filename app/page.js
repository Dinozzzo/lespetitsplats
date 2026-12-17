import styles from "./page.module.css";
import Header from "@/components/Header/Header";
import SearchBar from "@/components/SearchBar/SearchBar";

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
      <main></main>
    </>
  );
}
