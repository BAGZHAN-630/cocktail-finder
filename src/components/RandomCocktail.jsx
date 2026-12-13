import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Shuffle } from "lucide-react"
import { fetchCocktails, getRandomCocktail } from "../utils/api"

export default function RandomCocktail() {
  const navigate = useNavigate()
  const request = useRef(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  useEffect(() => () => request.current?.abort(), [])

  async function openRandomRecipe() {
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    setLoading(true)
    setError("")
    try {
      const [cocktail] = await fetchCocktails(getRandomCocktail(), controller.signal)
      if (!cocktail?.idDrink) {
        if (!controller.signal.aborted) setError("No recipe returned. Try another random pick.")
        return
      }
      if (!controller.signal.aborted) navigate(`/cocktails/${cocktail.idDrink}`)
    } catch {
      if (!controller.signal.aborted) setError("Could not load a recipe. Check your connection and try again.")
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }

  return <div><button className="button secondary" type="button" disabled={loading} onClick={openRandomRecipe}>
    <Shuffle size={18} aria-hidden="true" /> {loading ? "Finding a cocktail..." : "Surprise Me"}
  </button>{error && <p className="field-error" role="alert">{error}</p>}</div>
}
