import CocktailCard from "./CocktailCard"

export default function CocktailList({ cocktails, Heading = "h2" }) {
  if (!cocktails.length) {
    return <div className="state"><Heading>No cocktails found</Heading><p>Try another search or category.</p></div>
  }
  return <div className="grid">{cocktails.map((cocktail) => <CocktailCard Heading={Heading} key={cocktail.idDrink} cocktail={cocktail} />)}</div>
}
