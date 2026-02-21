import { Link } from 'react-router-dom'

function Footer() {
    const year = new Date().getFullYear()

    const scrollToSection = (id) => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    {/* Brand */}
                    <div className="footer-brand">
                        <Link to="/" className="nav-logo" style={{ display: 'inline-flex', marginBottom: '16px' }}>
                            <div className="logo-icon">🚀</div>
                            <span>Rank Boost Pro</span>
                        </Link>
                        <p>
                            Expert SEO solutions crafted to help businesses grow their online presence,
                            drive organic traffic, and achieve lasting search engine rankings.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <div className="footer-links">
                            <Link to="/">Home</Link>
                            <a href="#pricing" onClick={(e) => { e.preventDefault(); scrollToSection('pricing') }}>Pricing Plans</a>
                            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>Contact Us</a>
                            <Link to="/checkout/starter">Starter Plan</Link>
                            <Link to="/checkout/pro">Pro Plan</Link>
                            <Link to="/checkout/ultimate">Ultimate Plan</Link>
                        </div>
                    </div>

                    {/* Contact */}
                    <div className="footer-section">
                        <h4>Contact Us</h4>
                        <a href="mailto:Toniaflora2024@gmail.com" className="footer-contact-item">
                            <span className="icon">📧</span>
                            Toniaflora2024@gmail.com
                        </a>
                        <a href="https://t.me/+12798007315" target="_blank" rel="noopener noreferrer" className="footer-contact-item">
                            <span className="icon">💬</span>
                            Telegram: +12798007315
                        </a>
                        <div className="footer-contact-item" style={{ cursor: 'default' }}>
                            <span className="icon">⏰</span>
                            Mon–Sat, 9am–6pm
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© {year} Rank Boost Pro. All rights reserved.</p>
                    <div className="footer-badges">
                        <span className="footer-badge">🔒 Secure</span>
                        <span className="footer-badge">⚡ Fast</span>
                        <span className="footer-badge">✅ Trusted</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
