"use client";
import styles from "./RecipeExplorer.module.css";
import Header from "@/components/Header/Header";
import SearchBar from "@/components/SearchBar/SearchBar";
import RecipeList from "@/components/RecipeList/RecipeList";
import Dropdown from "@/components/Dropdown/Dropdown";
import Tag from "@/components/Tag/Tag";
import { useEffect, useState } from "react";
import { filterRecipes, getAvailableOptions } from "@/utils/recipeFilters";

// Composant client qui porte l'interactivité de l'accueil : tags, filtres et liste de recettes
export default function RecipeExplorer({ recipes }) {
  // Tags sélectionnés : objets { type, value }, le type distingue un même mot dans deux catégories
  const [selectedTags, setSelectedTags] = useState([]);
  // search : texte affiché dans la barre, mis à jour à chaque frappe
  const [search, setSearch] = useState("");
  // debouncedSearch : texte réellement utilisé pour filtrer, mis à jour après une pause
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce : on attend 300 ms sans frappe avant de lancer la recherche
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    // Nouvelle frappe avant la fin du délai : on annule le minuteur précédent
    return () => clearTimeout(timer);
  }, [search]);

  // Mises à jour immuables : on crée toujours un nouveau tableau
  function addTag(type, value) {
    setSelectedTags([...selectedTags, { type, value }]);
  }

  function removeTag(tagToRemove) {
    setSelectedTags(selectedTags.filter((tag) => tag !== tagToRemove));
  }

  // Tout est recalculé à chaque rendu à partir des states : aucune liste dupliquée à synchroniser
  const filteredRecipes = filterRecipes(recipes, selectedTags, debouncedSearch);
  // Les dropdowns ne proposent que les valeurs des recettes encore affichées
  const availableIngredients = getAvailableOptions(filteredRecipes, "ingredients", selectedTags);
  const availableAppliances = getAvailableOptions(filteredRecipes, "appliances", selectedTags);
  const availableUstensils = getAvailableOptions(filteredRecipes, "ustensils", selectedTags);

  return (
    <>
      <Header>
        <h1 className={styles.title}>
          Découvrez nos recettes <br />
          du quotidien, simples et délicieuses
        </h1>
        <SearchBar value={search} onChange={setSearch} />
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
          {/* Aucun résultat (cas A1) : message à la place de la grille */}
          {filteredRecipes.length === 0 ? (
            <p className={styles.empty}>Aucune recette ne contient « {debouncedSearch} ». Vous pouvez chercher « tarte aux pommes », « poisson », etc.</p>
          ) : (
            <RecipeList recipes={filteredRecipes} />
          )}
        </div>
      </main>
    </>
  );
}
