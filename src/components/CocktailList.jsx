import CocktailCard from "./CocktailCard"

export default function CocktailList({ cocktails }) {
  if (!cocktails.length) {
    return <div className="state"><h3>No cocktails found</h3><p>Try another search or category.</p></div>
  }
  return <div className="grid">{cocktails.map((cocktail) => <CocktailCard key={cocktail.idDrink} cocktail={cocktail} />)}</div>
}
