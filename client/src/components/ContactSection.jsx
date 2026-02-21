function ContactSection() {
    return (
        <section className="contact" id="contact">
            <div className="container">
                <div className="contact-grid">
                    <div className="contact-info">
                        <div className="badge badge-primary" style={{ marginBottom: '16px' }}>📬 Get In Touch</div>
                        <h2>Let's Grow Your<br /><span style={{
                            background: 'var(--gradient-primary)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}>Business Together</span></h2>
                        <p>
                            Have questions about our SEO plans? Ready to start boosting your rankings?
                            Reach out to us and our team will get back to you quickly.
                        </p>

                        <div className="contact-cards">
                            <a href="mailto:Toniaflora2024@gmail.com" className="contact-card">
                                <div className="contact-icon" style={{ background: 'rgba(59, 130, 246, 0.15)' }}>
                                    📧
                                </div>
                                <div className="contact-detail">
                                    <h4>Email Us</h4>
                                    <p>Toniaflora2024@gmail.com</p>
                                </div>
                            </a>

                            <a href="https://t.me/+12798007315" target="_blank" rel="noopener noreferrer" className="contact-card">
                                <div className="contact-icon" style={{ background: 'rgba(45, 212, 191, 0.15)' }}>
                                    💬
                                </div>
                                <div className="contact-detail">
                                    <h4>Telegram</h4>
                                    <p>+12798007315</p>
                                </div>
                            </a>

                            <div className="contact-card" style={{ cursor: 'default' }}>
                                <div className="contact-icon" style={{ background: 'rgba(108, 99, 255, 0.15)' }}>
                                    ⏰
                                </div>
                                <div className="contact-detail">
                                    <h4>Response Time</h4>
                                    <p>Within 2–4 business hours</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-box">
                        <h3>Send Us a Message</h3>
                        <p>Fill out this form and we'll respond promptly.</p>
                        <form onSubmit={(e) => {
                            e.preventDefault()
                            window.location.href = 'mailto:Toniaflora2024@gmail.com'
                        }}>
                            <div className="form-group">
                                <label htmlFor="contact-name">Your Name</label>
                                <input type="text" id="contact-name" placeholder="John Doe" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="contact-email">Email Address</label>
                                <input type="email" id="contact-email" placeholder="john@example.com" required />
                            </div>
                            <div className="form-group">
                                <label htmlFor="contact-message">Message</label>
                                <textarea id="contact-message" placeholder="Tell us about your website and SEO goals..." required></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                                📤 Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactSection
