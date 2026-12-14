import { afterEach, expect, it, vi } from "vitest"
import { act, renderHook } from "@testing-library/react"
import useLocalStorage from "../hooks/useLocalStorage"

afterEach(() => vi.restoreAllMocks())

it("repairs malformed saved JSON using the fallback", () => {
  localStorage.setItem("saved", "{")
  const { result } = renderHook(() => useLocalStorage("saved", []))
  expect(result.current[0]).toEqual([])
  expect(localStorage.getItem("saved")).toBe("[]")
})

it("keeps changes in memory if browser storage is blocked", () => {
  const deny = () => { throw new DOMException("Blocked", "SecurityError") }
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(deny)
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(deny)
  const { result } = renderHook(() => useLocalStorage("theme", "dark"))
  act(() => result.current[1]("light"))
  expect(result.current[0]).toBe("light")
})
