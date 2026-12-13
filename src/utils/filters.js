export function filterCocktails(cocktails, category, alcohol, sort) {
  const results = cocktails.filter((cocktail) =>
    (category === "All" || category === cocktail.strCategory) &&
    (alcohol === "All" || alcohol === cocktail.strAlcoholic))
  if (sort === "name-az") results.sort((a, b) => a.strDrink.localeCompare(b.strDrink))
  if (sort === "name-za") results.sort((a, b) => b.strDrink.localeCompare(a.strDrink))
  return results
}

export function getCategories(cocktails) {
  return [...new Set(cocktails.map((cocktail) => cocktail.strCategory).filter(Boolean))].sort()
}
