function HeroSection() {
    const scrollToPricing = () => {
        const el = document.getElementById('pricing')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    const scrollToContact = () => {
        const el = document.getElementById('contact')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <section className="hero" id="home">
            {/* Background elements */}
            <div className="hero-bg">
                <div className="hero-grid"></div>
                <div className="hero-orb hero-orb-1"></div>
                <div className="hero-orb hero-orb-2"></div>
                <div className="hero-orb hero-orb-3"></div>
            </div>

            <div className="container">
                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="badge badge-primary">🎯 #1 Affordable SEO Agency</span>
                    </div>

                    <h1 className="hero-title">
                        <span className="highlight">Rank</span>{' '}
                        <span className="rank">Boost</span>{' '}
                        Pro
                    </h1>

                    <p className="hero-subtitle">
                        Affordable SEO Solutions to Boost Your Rankings.
                        Get more traffic, leads, and revenue with expert SEO strategies
                        tailored to your business goals.
                    </p>

                    <div className="hero-actions">
                        <button className="btn btn-primary" onClick={scrollToPricing} id="view-plans-btn">
                            💰 View Plans
                        </button>
                        <button className="btn btn-outline" onClick={scrollToContact}>
                            📧 Contact Us
                        </button>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <div className="stat-number">500+</div>
                            <div className="stat-label">Clients Served</div>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <div className="stat-number">98%</div>
                            <div className="stat-label">Satisfaction Rate</div>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <div className="stat-number">10x</div>
                            <div className="stat-label">Avg. Traffic Boost</div>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <div className="stat-number">5★</div>
                            <div className="stat-label">Rating</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection
