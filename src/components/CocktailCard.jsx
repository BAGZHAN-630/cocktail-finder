import { memo } from "react"
import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import FavouriteButton from "./FavouriteButton"

function CocktailCard({ cocktail, Heading = "h2" }) {
  return (
    <article className="card">
      <div className="card-image">
        <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink} loading="lazy" />
        <span className="badge">{cocktail.strAlcoholic}</span>
        <FavouriteButton cocktail={cocktail} />
      </div>
      <div className="card-body">
        <p className="eyebrow">{cocktail.strCategory}</p>
        <Heading>{cocktail.strDrink}</Heading>
        <p className="muted">{cocktail.strGlass}</p>
        <Link className="button secondary" to={`/cocktails/${cocktail.idDrink}`}
          aria-label={`View recipe for ${cocktail.strDrink}`}>View Recipe <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </article>
  )
}

export default memo(CocktailCard)
