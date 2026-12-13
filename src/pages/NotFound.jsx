import { Link } from "react-router-dom"

export default function NotFound() {
  return <section className="container section state"><h1>404</h1><p>Page Not Found</p><Link to="/" className="button">Back to Home</Link></section>
}
