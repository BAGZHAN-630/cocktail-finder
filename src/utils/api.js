const base = "https://www.thecocktaildb.com/api/json/v1/1"
export const searchCocktails = (name) => base + "/search.php?s=" + encodeURIComponent(name)
export const getCocktailsByLetter = (letter) => base + "/search.php?f=" + encodeURIComponent(letter)
export const getCocktailById = (id) => base + "/lookup.php?i=" + encodeURIComponent(id)
export const getRandomCocktail = () => base + "/random.php"

export async function fetchCocktails(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error("Unable to load recipes. Please try again.")
  const { drinks } = await response.json()
  return Array.isArray(drinks) ? drinks : []
}
