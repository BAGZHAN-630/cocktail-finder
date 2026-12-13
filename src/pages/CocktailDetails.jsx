import { Link, useParams } from "react-router-dom"
import { ArrowLeft } from "lucide-react"
import useFetch from "../hooks/useFetch"
import { getCocktailById } from "../utils/api"
import Loading from "../components/Loading"
import ErrorMessage from "../components/ErrorMessage"
import FavouriteButton from "../components/FavouriteButton"
import Tabs from "../components/Tabs"

export default function CocktailDetails() {
  const { id } = useParams()
  const { data, loading, error, retry } = useFetch(getCocktailById(id))
  const cocktail = data[0]
  const ingredients = []
  if (cocktail) {
    for (let index = 1; index <= 15; index++) {
      const name = cocktail[`strIngredient${index}`]?.trim()
      if (name) ingredients.push({ name, measure: cocktail[`strMeasure${index}`]?.trim() })
    }
  }

  return (
    <section className="container section">
      <Link className="back" to="/cocktails"><ArrowLeft size={18} aria-hidden="true" /> Back to Cocktails</Link>
      {loading ? <Loading /> : error ? <ErrorMessage message={error} onRetry={retry} /> : !cocktail ? (
        <div className="state"><h1>Cocktail not found</h1><p>This recipe is unavailable.</p></div>
      ) : (
        <div className="recipe">
          <img src={cocktail.strDrinkThumb} alt={cocktail.strDrink} />
          <div>
            <h1>{cocktail.strDrink}</h1>
            <p className="recipe-meta muted">{[cocktail.strCategory, cocktail.strGlass, cocktail.strAlcoholic].filter(Boolean).join(" · ")}</p>
            <FavouriteButton cocktail={cocktail} showText />
            <Tabs key={id}>
              <Tabs.Tab label="Ingredients">
                <h2>What you need</h2>
                {ingredients.length ? <ul className="ingredients">{ingredients.map(({ name, measure }, index) => (
                  <li key={index}><span>{name}</span><strong>{measure || "As needed"}</strong></li>
                ))}</ul> : <p>No ingredients available.</p>}
              </Tabs.Tab>
              <Tabs.Tab label="Instructions">
                <h2>How to prepare</h2>
                <p className="instructions">{cocktail.strInstructions || "Instructions are not available."}</p>
              </Tabs.Tab>
              <Tabs.Tab label="Information">
                <h2>About this cocktail</h2>
                <dl className="ingredients">
                  <div><dt>Category</dt><dd>{cocktail.strCategory || "Unknown"}</dd></div>
                  <div><dt>Drink type</dt><dd>{cocktail.strAlcoholic || "Unknown"}</dd></div>
                  <div><dt>Glass</dt><dd>{cocktail.strGlass || "Unknown"}</dd></div>
                </dl>
              </Tabs.Tab>
            </Tabs>
          </div>
        </div>
      )}
    </section>
  )
}
