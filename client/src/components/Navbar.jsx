import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToSection = (id) => {
        const el = document.getElementById(id)
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' })
            setMenuOpen(false)
        }
    }

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <Link to="/" className="nav-logo">
                    <div className="logo-icon">🚀</div>
                    <span>Rank Boost Pro</span>
                </Link>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing') }}>Plans</a>
                    <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Contact</a>
                </div>

                <div className="nav-cta">
                    <a
                        href="#pricing"
                        className="btn btn-primary"
                        style={{ padding: '10px 24px', fontSize: '0.9rem' }}
                        onClick={(e) => { e.preventDefault(); scrollToSection('pricing') }}
                    >
                        Get Started
                    </a>
                </div>

                <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            {/* Mobile menu */}
            <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
                <Link to="/" onClick={() => setMenuOpen(false)}>🏠 Home</Link>
                <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing') }}>💰 Plans</a>
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>📧 Contact</a>
                <a href="#pricing" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('pricing') }}>Get Started</a>
            </div>
        </nav>
    )
}

export default Navbar
