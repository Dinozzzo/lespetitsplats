"use client";
import styles from "./RecipeExplorer.module.css";
import Header from "@/components/Header/Header";
import SearchBar from "@/components/SearchBar/SearchBar";
import RecipeList from "@/components/RecipeList/RecipeList";
import Dropdown from "@/components/Dropdown/Dropdown";
import Tag from "@/components/Tag/Tag";
import { useState } from "react";

// Vérifie si une recette correspond à un tag, selon son type
function matchesTag(recipe, tag) {
  if (tag.type === "appliances") {
    return recipe.appliance.toLowerCase() === tag.value;
  }
  if (tag.type === "ustensils") {
    return recipe.ustensils.some((ustensil) => ustensil.toLowerCase() === tag.value);
  }
  return recipe.ingredients.some((item) => item.ingredient.toLowerCase() === tag.value);
}

// Composant client qui porte l'interactivité de l'accueil : tags, filtres et liste de recettes
export default function RecipeExplorer({ recipes }) {
  // Tags sélectionnés : objets { type, value }, le type distingue un même mot dans deux catégories
  const [selectedTags, setSelectedTags] = useState([]);

  // Mises à jour immuables : on crée toujours un nouveau tableau
  function addTag(type, value) {
    setSelectedTags([...selectedTags, { type, value }]);
  }

  function removeTag(tagToRemove) {
    setSelectedTags(selectedTags.filter((tag) => tag !== tagToRemove));
  }

  const filteredRecipes = recipes.filter((recipe) => selectedTags.every((tag) => matchesTag(recipe, tag)));

  // Listes des filtres : valeurs uniques, en minuscules pour éviter les doublons de casse,
  // puis sans les éléments déjà sélectionnés en tag

  // Ingrédients
  const ingredients = [...new Set(filteredRecipes.flatMap((recipe) => recipe.ingredients.map((ingredient) => ingredient.ingredient.toLowerCase())))];
  const availableIngredients = ingredients.filter((ingredient) => !selectedTags.some((tag) => tag.type === "ingredients" && tag.value === ingredient));

  // Appareils
  const appliances = [...new Set(filteredRecipes.map((recipe) => recipe.appliance.toLowerCase()))];
  const availableAppliances = appliances.filter((appliance) => !selectedTags.some((tag) => tag.type === "appliances" && tag.value === appliance));

  // Ustensiles
  const ustensils = [...new Set(filteredRecipes.flatMap((recipe) => recipe.ustensils.map((ustensil) => ustensil.toLowerCase())))];
  const availableUstensils = ustensils.filter((ustensil) => !selectedTags.some((tag) => tag.type === "ustensils" && tag.value === ustensil));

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
                <Dropdown label="Ingrédients" items={availableIngredients} onSelect={(value) => addTag("ingredients", value)} />
                <Dropdown label="Appareils" items={availableAppliances} onSelect={(value) => addTag("appliances", value)} />
                <Dropdown label="Ustensiles" items={availableUstensils} onSelect={(value) => addTag("ustensils", value)} />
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
              {filteredRecipes.length} {filteredRecipes.length <= 1 ? "recette" : "recettes"}
            </p>
          </div>
          <RecipeList recipes={filteredRecipes} />
        </div>
      </main>
    </>
  );
}
