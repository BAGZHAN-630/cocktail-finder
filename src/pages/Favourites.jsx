import { Link } from "react-router-dom"
import { useApp } from "../context/context"
import CocktailList from "../components/CocktailList"

export default function Favourites() {
  const { favourites, clearFavourites } = useApp()
  return (
    <section className="container section">
      <div className="heading"><h1>My Favourites</h1><p>Your saved cocktail recipes.</p></div>
      {favourites.length ? (
        <>
          <div className="toolbar">
            <p role="status">{favourites.length} saved cocktails</p>
            <button type="button" className="button secondary"
              onClick={() => { if (window.confirm("Remove all saved cocktails?")) clearFavourites() }}>Clear All</button>
          </div>
          <CocktailList cocktails={favourites} />
        </>
      ) : (
        <div className="panel state">
          <h2>No favourites yet</h2><p>Save a recipe using the heart button.</p>
          <Link to="/cocktails" className="button">Explore Cocktails</Link>
        </div>
      )}
    </section>
  )
}
