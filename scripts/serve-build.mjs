import { createServer } from "node:http"
import { readFile } from "node:fs/promises"
import { spawn } from "node:child_process"

const root = new URL("../dist/", import.meta.url)
const index = await readFile(new URL("index.html", root))
const types = {
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8"
}

const server = createServer(async (request, response) => {
  const path = (request.url || "/").split("?")[0]
  if (path.startsWith("/assets/")) {
    const match = /^\/assets\/[\w.-]+\.(js|css)$/.exec(path)
    if (match) {
      try {
        const asset = await readFile(new URL(path.slice(1), root))
        response.writeHead(200, { "Content-Type": types["." + match[1]] })
        response.end(asset)
        return
      } catch {
        // Respond with a 404 for missing assets.
      }
    }
    response.writeHead(404)
    response.end()
    return
  }

  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" })
  response.end(index)
})

server.listen({ host: "127.0.0.1", port: 0 }, () => {
  const url = `http://127.0.0.1:${server.address().port}/`
  console.log(`Cocktail Finder: ${url}`)
  if (process.platform === "win32" && !process.argv.includes("--no-open")) {
    const browser = spawn("cmd.exe", ["/d", "/c", "start", "", url], { stdio: "ignore" })
    browser.on("error", () => console.log("Open the URL above in your browser."))
  }
})
