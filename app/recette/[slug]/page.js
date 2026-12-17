import recipes from "@/data/recipes.json";
import Header from "@/components/Header/Header";
import Image from "next/image";
import { notFound } from "next/navigation";
import styles from "./page.module.css";

// Page recette dynamique : /recette/[slug]
export default async function RecipePage({ params }) {
  // params est une Promise depuis Next 15
  const { slug } = await params;
  const recipe = recipes.find((item) => item.slug === slug);

  // Slug inconnu : on bascule sur la page 404
  if (!recipe) {
    notFound();
  }

  return (
    <>
      <Header variant="small" />
      <main className={styles.main}>
        <article className={styles.recipe}>
          <Image className={styles.image} src={`/images/recipes/${recipe.image}`} alt={recipe.name} loading="eager" width={606} height={738} />
          <div className={styles.content}>
            <h1 className={styles.title}>{recipe.name}</h1>
            <section>
              <h2 className={styles.subtitle}>Temps de préparation</h2>
              <span className={styles.time}>{recipe.time}min</span>
            </section>
            <section>
              <h2 className={styles.subtitle}>Ingrédients</h2>
              <ul className={styles.grid}>
                {recipe.ingredients.map((item) => (
                  <li key={item.ingredient}>
                    <span className={styles.name}>{item.ingredient}</span>
                    <span className={styles.quantity}>{`${item.quantity ?? ""} ${item.unit ?? ""}`}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className={styles.subtitle}>Ustensiles nécessaires</h2>
              <ul className={styles.grid}>
                {recipe.ustensils.map((ustensil) => (
                  <li key={ustensil} className={styles.name}>
                    {ustensil}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className={styles.subtitle}>Appareils nécessaires</h2>
              <p className={styles.name}>{recipe.appliance}</p>
            </section>
            <section>
              <h2 className={styles.subtitle}>Recette</h2>
              <p className={styles.description}>{recipe.description}</p>
            </section>
          </div>
        </article>
      </main>
    </>
  );
}
