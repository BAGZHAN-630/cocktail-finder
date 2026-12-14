import { expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import Tabs from "../components/Tabs"

it("respects browser shortcuts and moves from the active tab into its panel", async () => {
  const user = userEvent.setup()
  render(<Tabs>
    <Tabs.Tab label="Ingredients">Mint</Tabs.Tab>
    <Tabs.Tab label="Method">Stir</Tabs.Tab>
    <Tabs.Tab label="Glass">Highball</Tabs.Tab>
  </Tabs>)
  await user.tab()
  await user.keyboard("{Alt>}{ArrowLeft}{/Alt}")
  expect(screen.getByRole("tab", { name: "Ingredients" })).toHaveFocus()
  await user.keyboard("{End}")
  expect(screen.getByRole("tab", { selected: true })).toHaveTextContent("Glass")
  await user.keyboard("{Home}")
  expect(screen.getByRole("tab", { name: "Ingredients" })).toHaveFocus()
  await user.tab()
  expect(screen.getByRole("tabpanel", { name: "Ingredients" })).toHaveFocus()
})
