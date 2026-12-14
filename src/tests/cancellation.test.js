import { afterEach, expect, it, vi } from "vitest"
import { act, renderHook } from "@testing-library/react"
import useFetch from "../hooks/useFetch"

afterEach(() => vi.unstubAllGlobals())

it("aborts superseded lookups and ignores late responses", async () => {
  const pending = {}
  vi.stubGlobal("fetch", vi.fn((url, { signal }) => new Promise(resolve => {
    pending[url] = { signal, finish: () => resolve({
      ok: true, json: async () => ({ drinks: [{ strDrink: url }] })
    }) }
  })))
  const view = renderHook(url => useFetch(url), { initialProps: "first" })
  view.rerender("second")
  expect(pending.first.signal.aborted).toBe(true)
  await act(async () => pending.second.finish())
  await act(async () => pending.first.finish())
  expect(view.result.current.data).toEqual([{ strDrink: "second" }])
  expect(view.result.current.error).toBe("")
  view.rerender("last")
  view.unmount()
  expect(pending.last.signal.aborted).toBe(true)
})
