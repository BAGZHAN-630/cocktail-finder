import { it, expect } from "vitest"
import { filterCocktails } from "../utils/filters"
import { validateContact } from "../utils/validation"

const drinks = [
  { strDrink: "Mojito", strCategory: "Cocktail", strAlcoholic: "Alcoholic" },
  { strDrink: "Apple Juice", strCategory: "Other", strAlcoholic: "Non alcoholic" },
  { strDrink: "Margarita", strCategory: "Cocktail", strAlcoholic: "Alcoholic" }
]

it("filters by category and drink type", () => {
  expect(filterCocktails(drinks, "Cocktail", "Alcoholic", "default")).toEqual([drinks[0], drinks[2]])
})

it("sorts by name without changing the original results", () => {
  expect(filterCocktails(drinks, "All", "All", "name-az")).toEqual([drinks[1], drinks[2], drinks[0]])
  expect(drinks[0].strDrink).toBe("Mojito")
})

it("rejects invalid contact form data", () => {
  expect(Object.keys(validateContact({ name: "", email: "wrong", subject: "", message: "Hi" })))
    .toEqual(["name", "email", "subject", "message"])
})
