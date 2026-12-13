export default function Filters({ category, categories, onCategory, alcohol, onAlcohol, sort, onSort, onReset }) {
  return (
    <div className="filters">
      <label>Category
        <select value={category} onChange={(event) => onCategory(event.target.value)}>
          <option value="All">All Categories</option>
          {categories.map((item) => <option key={item}>{item}</option>)}
        </select>
      </label>
      <label>Drink Type
        <select value={alcohol} onChange={(event) => onAlcohol(event.target.value)}>
          <option value="All">All Types</option>
          <option>Alcoholic</option><option value="Non alcoholic">Non-alcoholic</option><option>Optional alcohol</option>
        </select>
      </label>
      <label>Sort By
        <select value={sort} onChange={(event) => onSort(event.target.value)}>
          <option value="default">Default</option><option value="name-az">Name: A–Z</option><option value="name-za">Name: Z–A</option>
        </select>
      </label>
      <button type="button" className="button secondary" onClick={onReset}>Reset</button>
    </div>
  )
}
