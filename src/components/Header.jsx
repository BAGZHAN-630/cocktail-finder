import { NavLink } from "react-router-dom"
import { Martini, Moon, Sun } from "lucide-react"
import { useApp } from "../context/context"

export default function Header() {
  const { theme, toggleTheme, favourites } = useApp()
  return (
    <header className="header">
      <div className="container nav">
        <NavLink to="/" className="logo"><Martini aria-hidden="true" /> Cocktail<span>Finder</span></NavLink>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/cocktails">Cocktails</NavLink>
          <NavLink to="/favourites">Favourites {favourites.length > 0 && <span className="count">{favourites.length}</span>}</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <button type="button" className="icon-button" onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
          {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
        </button>
      </div>
    </header>
  )
}
