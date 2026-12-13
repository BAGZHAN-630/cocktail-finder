import { Heart } from "lucide-react"
import { useApp } from "../context/context"

export default function FavouriteButton({ cocktail, showText = false }) {
  const { favourites, toggleFavourite } = useApp()
  const saved = favourites.some((item) => item.idDrink === cocktail.idDrink)
  const label = saved ? `Remove ${cocktail.strDrink} from favourites` : `Add ${cocktail.strDrink} to favourites`
  return (
    <button type="button" className={`favourite ${saved ? "saved" : ""}`} aria-label={showText ? undefined : label}
      aria-pressed={saved} onClick={() => toggleFavourite(cocktail)}>
      <Heart size={21} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
      {showText && <span>{saved ? "Remove from Favourites" : "Add to Favourites"}</span>}
    </button>
  )
}

