"use client";
import styles from "./RecipeExplorer.module.css";
import Header from "@/components/Header/Header";
import SearchBar from "@/components/SearchBar/SearchBar";
import RecipeList from "@/components/RecipeList/RecipeList";
import Dropdown from "@/components/Dropdown/Dropdown";
import Tag from "@/components/Tag/Tag";
import { useState } from "react";

export default function RecipeExplorer({ recipes }) {
  const [selectedTags, setSelectedTags] = useState([]);

  function addTag(type, value) {
    setSelectedTags([...selectedTags, { type, value }]);
  }

  function removeTag(tagToRemove) {
    setSelectedTags(selectedTags.filter((tag) => tagToRemove));
  }
  // Ingrédients
  const ingredients = [...new Set(recipes.flatMap((recipe) => recipe.ingredients.map((ingredient) => ingredient.ingredient.toLowerCase())))];

  // Appliances
  const appliances = [...new Set(recipes.map((recipe) => recipe.appliance.toLowerCase()))];

  // Ustensiles
  const ustensils = [...new Set(recipes.flatMap((recipe) => recipe.ustensils.map((ustensil) => ustensil.toLowerCase())))];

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
            <div>
              <div className={styles.dropdowns}>
                <Dropdown label="Ingrédients" items={ingredients} onSelect={(value) => addTag("ingredients", value)} />
                <Dropdown label="Appareils" items={appliances} onSelect={(value) => addTag("appliances", value)} />
                <Dropdown label="Ustensiles" items={ustensils} onSelect={(value) => addTag("ustensils", value)} />
              </div>
              <ul className={styles.tags}>
                {selectedTags.map((tag) => (
                  <li key={`${tag.type}-${tag.value}`}>
                    <Tag label={tag.value} onRemove={() => removeTag(tag)} />
                  </li>
                ))}
              </ul>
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
