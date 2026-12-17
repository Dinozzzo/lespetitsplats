// Prépare un texte pour la comparaison : minuscules et sans accents ("Crème" → "creme")
export function normalize(text) {
  return (
    text
      // Sépare chaque lettre de son accent : "è" devient "e" + "`"
      .normalize("NFD")
      // Supprime les accents ainsi détachés (plage Unicode des diacritiques)
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
  );
}
