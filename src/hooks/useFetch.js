import { useEffect, useState } from "react"
import { fetchCocktails } from "../utils/api"

const empty = []

export default function useFetch(url) {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    if (!url) return
    fetchCocktails(url, controller.signal).then(
      (data) => {
        if (!controller.signal.aborted) setResult({ url, attempt, data, error: "" })
      },
      () => {
        if (!controller.signal.aborted) {
          setResult({ url, attempt, data: empty, error: "Could not load recipes. Check your connection and try again." })
        }
      }
    )
    return () => controller.abort()
  }, [url, attempt])

  const ready = result?.url === url && result.attempt === attempt
  return {
    data: ready ? result.data : empty,
    error: ready ? result.error : "",
    loading: Boolean(url) && !ready,
    retry: () => setAttempt((current) => current + 1)
  }
}
