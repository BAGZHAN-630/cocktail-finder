import { afterEach, expect, it, vi } from "vitest"
import { fetchCocktails, requestTimeoutMs } from "../utils/api"

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

it("stops a stalled request without cancelling its caller", async () => {
  vi.useFakeTimers()
  const caller = new AbortController()
  vi.stubGlobal("fetch", vi.fn((url, { signal }) => new Promise((resolve, reject) => {
    signal.addEventListener("abort", () => reject(signal.reason), { once: true })
  })))
  const result = fetchCocktails("/slow", caller.signal)
  const check = expect(result).rejects.toMatchObject({ name: "TimeoutError" })
  await vi.advanceTimersByTimeAsync(requestTimeoutMs)
  await check
  expect(caller.signal.aborted).toBe(false)
  expect(vi.getTimerCount()).toBe(0)
})
