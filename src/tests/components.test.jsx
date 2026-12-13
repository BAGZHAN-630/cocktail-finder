import { it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import { AppProvider } from "../context/AppContext"
import CocktailCard from "../components/CocktailCard"
import Loading from "../components/Loading"
import ErrorMessage from "../components/ErrorMessage"

it("renders a cocktail card and its recipe link", () => {
  render(
    <AppProvider>
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <CocktailCard cocktail={{ idDrink: "11000", strDrink: "Mojito", strDrinkThumb: "/sample.jpg" }} />
      </MemoryRouter>
    </AppProvider>
  )
  expect(screen.getByRole("heading", { name: "Mojito" })).toBeInTheDocument()
  expect(screen.getByAltText("Mojito")).toBeInTheDocument()
  expect(screen.getByRole("link", { name: "View recipe for Mojito" })).toHaveAttribute("href", "/cocktails/11000")
})

it("announces loading status", () => {
  render(<Loading />)
  expect(screen.getByRole("status")).toHaveTextContent("Loading cocktails...")
})

it("displays the network error", () => {
  render(<ErrorMessage message="Network error" />)
  expect(screen.getByRole("alert")).toHaveTextContent("Network error")
})
