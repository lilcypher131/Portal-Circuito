import { useEffect, useState, useRef } from "react"
import "../styles/Navbar.css"

function Navbar() {
  const [showNavbar, setShowNavbar] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false) // Novo estado para o menu
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY
      if (currentScroll < 80) {
        setShowNavbar(true)
      } else if (currentScroll > lastScrollY.current) {
        setShowNavbar(false)
        setMenuOpen(false) // Fecha o menu se o usuário rolar para baixo
      } else {
        setShowNavbar(true)
      }
      lastScrollY.current = currentScroll
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={`navbar ${!showNavbar ? "hidden" : ""}`}>
      <a href="#home" className="logo">
        <img src="/images/logo-sozinha.svg" alt="Logo" />
        <div className="logo-text">
          <span>Circuito</span>
          <span>Dourado</span>
        </div>
      </a>

      {/* Botão Hambúrguer - Visível apenas no Mobile */}
      <button className={`hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </button>

      {/* Nav Links - Adicionamos a classe 'active' quando aberto */}
      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#quem-somos" onClick={() => setMenuOpen(false)}>Sobre</a>
        <a href="#servicos" onClick={() => setMenuOpen(false)}>Assinatura</a>
        <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a>
        <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
      </nav>
    </header>
  )
}

export default Navbar