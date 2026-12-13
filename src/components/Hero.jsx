import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import RandomCocktail from "./RandomCocktail"

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <h1>Find your next<br /><em>favourite cocktail.</em></h1>
        <p>Explore recipes, discover new flavours and save your favourite drinks.</p>
        <div className="actions">
          <Link to="/cocktails" className="button">Explore Cocktails <ArrowRight size={20} aria-hidden="true" /></Link>
          <RandomCocktail />
        </div>
      </div>
    </section>
  )
}
