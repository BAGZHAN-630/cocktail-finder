const base = "https://www.thecocktaildb.com/api/json/v1/1"
export const searchCocktails = (name) => base + "/search.php?s=" + encodeURIComponent(name)
export const getCocktailsByLetter = (letter) => base + "/search.php?f=" + encodeURIComponent(letter)
export const getCocktailById = (id) => base + "/lookup.php?i=" + encodeURIComponent(id)
export const getRandomCocktail = () => base + "/random.php"

export const requestTimeoutMs = 12000

export async function fetchCocktails(url, signal) {
  const controller = new AbortController()
  const cancel = () => controller.abort()
  if (signal?.aborted) cancel()
  else signal?.addEventListener("abort", cancel, { once: true })

  const timer = setTimeout(() => controller.abort(new DOMException(
    "Recipe request timed out.", "TimeoutError"
  )), requestTimeoutMs)
  try {
    const response = await fetch(url, { signal: controller.signal })
    if (!response.ok) throw new Error("Unable to load recipes. Please try again.")
    const { drinks } = await response.json()
    return Array.isArray(drinks) ? drinks : []
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener("abort", cancel)
  }
}
