import { it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import Tabs from "../components/Tabs"
import Contact from "../pages/Contact"

it("wraps focus and keeps only the selected panel visible", async () => {
  const user = userEvent.setup()
  render(<Tabs><Tabs.Tab label="First">Mint</Tabs.Tab><Tabs.Tab label="Last">Stir</Tabs.Tab></Tabs>)
  await user.tab()
  await user.keyboard("{ArrowLeft}")
  expect(screen.getByRole("tab", { selected: true })).toHaveFocus()
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Stir")
  await user.keyboard("{ArrowRight}")
  expect(screen.getByRole("tabpanel")).toHaveTextContent("Mint")
})

it("associates a blurred field with its error and clears it after correction", async () => {
  const user = userEvent.setup()
  render(<Contact />)
  await user.tab()
  await user.tab()
  const name = screen.getByLabelText("Full Name")
  expect(name).toHaveAccessibleDescription(/at least 2 characters/)
  await user.tab({ shift: true })
  await user.keyboard("Jo")
  expect(name).toHaveAttribute("aria-invalid", "false")
  expect(screen.getByRole("button", { name: "Send Message" })).toBeDisabled()
})
