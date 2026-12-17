import { normalize } from "@/utils/normalize";

// Nombre de caractères à partir duquel la recherche principale s'active
const MIN_SEARCH_LENGTH = 3;

// Valeurs d'une recette pour un type de filtre, en minuscules
// (l'appareil est unique : on le met dans un tableau pour traiter les 3 types pareil)
function getValues(recipe, type) {
  if (type === "appliances") return [recipe.appliance.toLowerCase()];
  if (type === "ustensils") return recipe.ustensils.map((ustensil) => ustensil.toLowerCase());
  return recipe.ingredients.map((item) => item.ingredient.toLowerCase());
}

// Vérifie si une recette correspond à un tag, selon son type
function matchesTag(recipe, tag) {
  return getValues(recipe, tag.type).includes(tag.value);
}

// Vérifie si le texte recherché apparaît dans le nom, la description ou un ingrédient
function matchesSearch(recipe, query) {
  return normalize(recipe.name).includes(query) || normalize(recipe.description).includes(query) || recipe.ingredients.some((item) => normalize(item.ingredient).includes(query));
}

// Recettes qui respectent tous les tags ET la recherche (ignorée sous 3 caractères)
export function filterRecipes(recipes, selectedTags, search) {
  const query = normalize(search.trim());
  return recipes.filter((recipe) => selectedTags.every((tag) => matchesTag(recipe, tag)) && (query.length < MIN_SEARCH_LENGTH || matchesSearch(recipe, query)));
}

// Options d'un dropdown : valeurs uniques des recettes affichées, sans celles déjà en tag
export function getAvailableOptions(recipes, type, selectedTags) {
  const values = [...new Set(recipes.flatMap((recipe) => getValues(recipe, type)))];
  return values.filter((value) => !selectedTags.some((tag) => tag.type === type && tag.value === value));
}
