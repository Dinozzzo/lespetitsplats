import Image from "next/image";
import Link from "next/link";
import styles from "./RecipeCard.module.css";

// Carte d'une recette, entièrement cliquable grâce au lien du titre (étiré en CSS)
export default function RecipeCard({ recipe }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image className={styles.image} src={`/images/recipes/${recipe.image}`} alt={recipe.name} sizes="(max-width: 1236px) 33vw, 380px" fill />
        <span className={styles.time}>{`${recipe.time}min`}</span>
      </div>
      <div className={styles.content}>
        <h2 className={styles.title}>
          <Link className={styles.link} href={`/recette/${recipe.slug}`}>
            {recipe.name}
          </Link>
        </h2>
        <h3 className={styles.subtitle}>Recette</h3>
        <p className={styles.description}>{recipe.description}</p>

        <section>
          <h3 className={styles.subtitle}>Ingrédients</h3>
          <ul className={styles.ingredients}>
            {recipe.ingredients.map((item) => (
              <li key={item.ingredient}>
                <span className={styles.ingredientName}>{item.ingredient}</span>
                {/* Quantité et unité sont optionnelles dans les données */}
                <span className={styles.quantity}>{`${item.quantity ?? ""} ${item.unit ?? ""}`}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
