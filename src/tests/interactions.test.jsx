import { it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { AppProvider } from "../context/AppContext"
import FavouriteButton from "../components/FavouriteButton"
import Contact from "../pages/Contact"
import App from "../App"

const cocktail = { idDrink: "11000", strDrink: "Mojito", strCategory: "Cocktail" }

it("saves and removes a favourite", async () => {
  const user = userEvent.setup()
  render(<AppProvider><FavouriteButton cocktail={cocktail} /></AppProvider>)
  await user.click(screen.getByRole("button", { name: "Add Mojito to favourites" }))
  expect(JSON.parse(localStorage.getItem("cocktail-favourites"))).toEqual([cocktail])
  await user.click(screen.getByRole("button", { name: "Remove Mojito from favourites" }))
  expect(JSON.parse(localStorage.getItem("cocktail-favourites"))).toEqual([])
})

it("submits valid form data and shows a success message", async () => {
  const user = userEvent.setup()
  render(<Contact />)
  const submit = screen.getByRole("button", { name: "Send Message" })
  expect(submit).toBeDisabled()
  await user.type(screen.getByLabelText("Full Name"), "Test User")
  await user.type(screen.getByLabelText("Email Address"), "user@example.com")
  await user.selectOptions(screen.getByLabelText("Subject"), "feedback")
  await user.type(screen.getByLabelText("Message"), "This is a good website.")
  expect(submit).toBeEnabled()
  await user.click(submit)
  expect(screen.getByLabelText("Full Name")).toHaveFocus()
  expect(screen.getByRole("status")).toHaveTextContent("Validation passed. No message was sent.")
})

it("keeps the selected letter after returning from a recipe", async () => {
  const user = userEvent.setup()
  const apple = { ...cocktail, strDrink: "Apple Sour" }
  vi.stubGlobal("fetch", vi.fn(async (url) => ({
    ok: true,
    json: async () => ({ drinks: url.endsWith("=m") ? [cocktail] : [apple] })
  })))
  const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {})
  window.history.replaceState(null, "", "/cocktails")
  try {
    render(<App />)
    await user.click(screen.getByRole("button", { name: "A", exact: true }))
    await user.click(await screen.findByRole("link", { name: "View recipe for Apple Sour" }))
    await screen.findByRole("heading", { name: "Apple Sour" })
    await user.click(screen.getByRole("link", { name: "Back to Cocktails" }))
    expect(screen.getByRole("button", { name: "A", exact: true })).toHaveAttribute("aria-pressed", "true")
    expect(await screen.findByRole("heading", { name: "Apple Sour" })).toBeInTheDocument()
  } finally {
    vi.unstubAllGlobals()
    scroll.mockRestore()
    window.history.replaceState(null, "", "/")
  }
})

