import { useCallback, useMemo } from "react"
import { AppContext } from "./context"
import useLocalStorage from "../hooks/useLocalStorage"

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("cocktail-theme", "dark")
  const [favourites, setFavourites] = useLocalStorage("cocktail-favourites", [])

  const toggleTheme = useCallback(() => {
    setTheme((current) => current === "dark" ? "light" : "dark")
  }, [setTheme])

  const toggleFavourite = useCallback((cocktail) => {
    setFavourites((current) => current.some((item) => item.idDrink === cocktail.idDrink)
      ? current.filter((item) => item.idDrink !== cocktail.idDrink)
      : [...current, cocktail])
  }, [setFavourites])

  const clearFavourites = useCallback(() => setFavourites([]), [setFavourites])

  const value = useMemo(() => ({
    theme, toggleTheme, favourites, toggleFavourite, clearFavourites
  }), [theme, toggleTheme, favourites, toggleFavourite, clearFavourites])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
