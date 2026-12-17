import RecipeExplorer from "@/components/RecipeExplorer/RecipeExplorer";
import recipes from "@/data/recipes.json";

// Page d'accueil (Server Component) : charge les données et les confie au composant client interactif
export default function Home() {
  return <RecipeExplorer recipes={recipes} />;
}
