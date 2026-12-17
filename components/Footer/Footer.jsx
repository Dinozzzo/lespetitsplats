import styles from "./Footer.module.css";

export default function Footer() {
  // Année calculée automatiquement
  const year = new Date().getFullYear();
  return <footer className={styles.footer}>{`Copyright © ${year} - Les Petits Plats`}</footer>;
}
