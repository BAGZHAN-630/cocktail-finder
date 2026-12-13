import { Link } from "react-router-dom"
import useFetch from "../hooks/useFetch"
import { getCocktailsByLetter } from "../utils/api"
import CocktailList from "./CocktailList"
import ErrorMessage from "./ErrorMessage"
import Loading from "./Loading"

export default function FeaturedCocktails() {
  const { data, loading, error, retry } = useFetch(getCocktailsByLetter("m"))

  return (
    <section className="container section">
      <div className="heading"><h2>Featured Cocktails</h2><p>Four recipes to start exploring.</p></div>
      {loading ? <Loading /> : error ? <ErrorMessage message={error} onRetry={retry} /> :
        <CocktailList Heading="h3" cocktails={data.slice(0, 4)} />}
      <div className="featured-action"><Link to="/cocktails" className="button secondary">View All Cocktails</Link></div>
    </section>
  )
}
