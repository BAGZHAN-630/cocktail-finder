import { afterEach, expect, it, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import RandomCocktail from "../components/RandomCocktail"

afterEach(() => vi.unstubAllGlobals())

it("lets a visitor try Surprise Me again after losing connectivity", async () => {
  const user = userEvent.setup()
  const request = vi.fn()
    .mockRejectedValueOnce(new TypeError("Failed to fetch"))
    .mockResolvedValueOnce({ ok: true, json: async () => ({ drinks: [] }) })
  vi.stubGlobal("fetch", request)
  render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <RandomCocktail />
  </MemoryRouter>)
  const pick = screen.getByRole("button", { name: /surprise me/i })
  await user.click(pick)
  expect(await screen.findByRole("alert")).toHaveTextContent(/connection/i)
  expect(pick).toBeEnabled()
  await user.click(pick)
  expect(await screen.findByRole("alert")).toHaveTextContent(/no recipe returned/i)
  expect(request).toHaveBeenCalledTimes(2)
})
