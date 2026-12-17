import styles from "./not-found.module.css";
import Header from "@/components/Header/Header";

// Page 404 : affichée pour une URL inconnue ou quand une page appelle notFound()
export default function NotFound() {
  return (
    <main className={styles.main}>
      <Header>
        <h1 className={styles.code}>404 :(</h1>
        <p className={styles.message}>La page que vous demandez est introuvable.</p>
      </Header>
    </main>
  );
}
