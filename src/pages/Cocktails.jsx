import { useMemo } from "react"
import useFetch from "../hooks/useFetch"
import useDebounce from "../hooks/useDebounce"
import useLocalStorage from "../hooks/useLocalStorage"
import { searchCocktails, getCocktailsByLetter } from "../utils/api"
import { filterCocktails, getCategories } from "../utils/filters"
import SearchBar from "../components/SearchBar"
import Filters from "../components/Filters"
import CocktailList from "../components/CocktailList"
import Loading from "../components/Loading"
import ErrorMessage from "../components/ErrorMessage"

const initial = { search: "", letter: "M", category: "All", alcohol: "All", sort: "default" }

export default function Cocktails() {
  const [filters, setFilters] = useLocalStorage("cocktail-catalog", initial)
  const { search, letter, category, alcohol, sort } = filters
  const query = search.trim()
  const debounced = useDebounce(query)
  const waiting = Boolean(query) && query !== debounced
  const url = waiting ? null : query ? searchCocktails(query) : getCocktailsByLetter(letter.toLowerCase())
  const { data, loading, error, retry } = useFetch(url)
  const categories = useMemo(() => getCategories(data), [data])
  const effectiveCategory = categories.includes(category) ? category : "All"
  const results = useMemo(() => filterCocktails(data, effectiveCategory, alcohol, sort), [data, effectiveCategory, alcohol, sort])

  function update(next) {
    setFilters((current) => ({ ...current, ...next }))
  }

  return (
    <section className="container section">
      <div className="heading"><h1>Discover Cocktails</h1><p>Search, filter and discover your favourite drinks.</p></div>
      <div className="panel controls">
        <SearchBar search={search} onSearch={(value) => update({ search: value, category: "All" })} />
        <Filters category={effectiveCategory} categories={categories} onCategory={(value) => update({ category: value })}
          alcohol={alcohol} onAlcohol={(value) => update({ alcohol: value })}
          sort={sort} onSort={(value) => update({ sort: value })} onReset={() => setFilters(initial)} />
      </div>
      <div className="alphabet" role="group" aria-label="Browse cocktails by first letter">
        {[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((item) => (
          <button type="button" key={item} aria-pressed={!query && letter === item}
            onClick={() => update({ letter: item, search: "", category: "All" })}>{item}</button>
        ))}
      </div>
      {waiting || loading ? <Loading /> : error ? <ErrorMessage message={error} onRetry={retry} /> : (
        <><p className="result-count muted" role="status">{results.length} cocktails found</p><CocktailList cocktails={results} /></>
      )}
    </section>
  )
}
