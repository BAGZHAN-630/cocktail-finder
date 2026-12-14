import { expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import { AppProvider } from "../context/AppContext"
import Header from "../components/Header"
import FavouriteButton from "../components/FavouriteButton"

it("names the active route and announces the next theme action", async () => {
  const user = userEvent.setup()
  render(<AppProvider>
    <MemoryRouter initialEntries={["/contact"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Header />
    </MemoryRouter>
  </AppProvider>)
  expect(screen.getByRole("link", { current: "page", name: "Contact" })).toBeVisible()
  await user.click(screen.getByRole("button", { name: "Switch to light theme" }))
  expect(screen.getByRole("button", { name: "Switch to dark theme" })).toHaveFocus()
})

it("keeps visible favourite text and pressed state in sync with Space", async () => {
  const user = userEvent.setup()
  render(<AppProvider><FavouriteButton showText cocktail={{ idDrink: "11000", strDrink: "Mojito" }} /></AppProvider>)
  await user.tab()
  expect(screen.getByRole("button", { pressed: false, name: "Add to Favourites" })).toHaveFocus()
  await user.keyboard(" ")
  expect(screen.getByRole("button", { pressed: true, name: "Remove from Favourites" })).toHaveFocus()
})
