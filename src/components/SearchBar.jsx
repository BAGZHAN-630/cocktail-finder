import { Search, X } from "lucide-react"

export default function SearchBar({ search, onSearch }) {
  return (
    <div className="search">
      <Search size={20} aria-hidden="true" />
      <input type="search" value={search} aria-label="Search cocktails" placeholder="Search cocktails..."
        onChange={(event) => onSearch(event.target.value)} />
      {search && <button type="button" className="icon-button" aria-label="Clear search" onClick={() => onSearch("")}><X size={18} /></button>}
    </div>
  )
}
