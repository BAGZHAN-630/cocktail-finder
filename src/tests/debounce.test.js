import { afterEach, expect, it, vi } from "vitest"
import { act, renderHook } from "@testing-library/react"
import useDebounce from "../hooks/useDebounce"

afterEach(() => vi.useRealTimers())

it("publishes only the final query after 500 ms of quiet", () => {
  vi.useFakeTimers()
  const view = renderHook(query => useDebounce(query), { initialProps: "" })
  view.rerender("mo")
  act(() => vi.advanceTimersByTime(300))
  view.rerender("mojito")
  act(() => vi.advanceTimersByTime(499))
  expect(view.result.current).toBe("")
  act(() => vi.advanceTimersByTime(1))
  expect(view.result.current).toBe("mojito")
  view.rerender("mint")
  view.unmount()
  expect(vi.getTimerCount()).toBe(0)
})
