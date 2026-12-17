import Image from "next/image";
import styles from "./RecipeCard.module.css";

export default function RecipeCard() {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image className={styles.image} src="/images/recipes/Recette01.jpg" alt="Limonade de coco" fill />
        <span className={styles.time}>10min</span>
      </div>
      <div className={styles.content}>
        <h2 className={styles.title}>Limonade de coco</h2>
        <h3 className={styles.subtitle}>Recette</h3>
        <p className={styles.description}>
          Mettre les glaçons à votre goût dans le blender, Ajouter le lait la crème de coco, le jus de 2 citrons et le sucre ensemble. Mixer jusqu&apos;à obtenir la consistance désirée.
        </p>
        <h3 className={styles.subtitle}>Ingrédients</h3>
        <ul className={styles.ingredients}>
          <li>
            <span className={styles.ingredientName}>Lait de coco</span>
            <span className={styles.quantity}>400ml</span>
          </li>
          <li>
            <span className={styles.ingredientName}>Crème de coco</span>
            <span className={styles.quantity}>4 cuillères</span>
          </li>
          <li>
            <span className={styles.ingredientName}>Glaçons</span>
            <span className={styles.quantity}>2</span>
          </li>
          <li>
            <span className={styles.ingredientName}>Jus de citron</span>
            <span className={styles.quantity}>2</span>
          </li>
          <li>
            <span className={styles.ingredientName}>Sucre</span>
            <span className={styles.quantity}>20g</span>
          </li>
        </ul>
      </div>
    </article>
  );
}
