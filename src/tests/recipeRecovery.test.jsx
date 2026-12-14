import { afterEach, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter, Route, Routes } from "react-router-dom"
import { AppProvider } from "../context/AppContext"
import CocktailDetails from "../pages/CocktailDetails"
afterEach(() => vi.unstubAllGlobals())
function openRecipe(request) {
  vi.stubGlobal("fetch", request)
  render(
    <AppProvider>
      <MemoryRouter initialEntries={["/cocktails/11000"]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/cocktails/:id" element={<CocktailDetails />} />
        </Routes>
      </MemoryRouter>
    </AppProvider>
  )
}

it("shows a missing recipe when a successful lookup returns no drinks", async () => {
  openRecipe(vi.fn().mockResolvedValue({ ok: true, json: async () => ({ drinks: null }) }))
  expect(await screen.findByRole("heading", { name: "Cocktail not found" })).toBeVisible()
  expect(screen.queryByRole("alert")).not.toBeInTheDocument()
})

it("recovers from an HTTP failure when the visitor retries the same recipe", async () => {
  const user = userEvent.setup()
  const request = vi.fn()
    .mockResolvedValueOnce({ ok: false, status: 503 })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({ drinks: [{ idDrink: "11000", strDrink: "Mojito" }] })
    })
  openRecipe(request)
  expect(await screen.findByRole("alert")).toHaveTextContent("Could not load recipes")
  await user.click(screen.getByRole("button", { name: "Try Again" }))
  expect(await screen.findByRole("heading", { name: "Mojito" })).toBeVisible()
  expect(screen.queryByRole("alert")).not.toBeInTheDocument()
  expect(request).toHaveBeenCalledTimes(2)
  expect(request.mock.calls[1][0]).toBe(request.mock.calls[0][0])
})
