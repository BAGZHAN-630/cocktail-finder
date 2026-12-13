import { Link } from "react-router-dom"

export default function Footer() {
  return <footer><div className="container footer"><Link to="/" className="logo">Cocktail Finder</Link><p>© {new Date().getFullYear()} · IITU Front-end Development</p><Link to="/contact">Contact</Link></div></footer>
}
