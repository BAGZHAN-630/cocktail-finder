import { BrowserRouter, Route, Routes } from "react-router-dom"
import { AppProvider } from "./context/AppContext"
import { useApp } from "./context/context"
import Header from "./components/Header"
import Footer from "./components/Footer"
import ScrollToTop from "./components/ScrollToTop"
import Home from "./pages/Home"
import Cocktails from "./pages/Cocktails"
import CocktailDetails from "./pages/CocktailDetails"
import Favourites from "./pages/Favourites"
import Contact from "./pages/Contact"
import NotFound from "./pages/NotFound"

function AppContent() {
  const { theme } = useApp()

  return (
    <div className={`app ${theme}`}>
      <ScrollToTop />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cocktails" element={<Cocktails />} />
          <Route path="/cocktails/:id" element={<CocktailDetails />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  return <AppProvider><BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><AppContent /></BrowserRouter></AppProvider>
}
