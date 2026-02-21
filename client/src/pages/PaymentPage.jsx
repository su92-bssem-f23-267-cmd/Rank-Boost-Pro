import { Link } from 'react-router-dom'
import { useEffect } from 'react'

function PaymentPage() {
    useEffect(() => {
        document.title = 'Payment – Rank Boost Pro'
    }, [])

    return (
        <div className="payment-page">
            <div className="payment-card">
                <div className="payment-icon-wrapper">
                    🔒
                </div>

                <h1>Payment Method Coming Soon</h1>

                <p>
                    Our secure payment gateway is currently under development.
                    Please contact us directly to complete your order and we'll process it manually with care.
                </p>

                <div className="payment-contact">
                    <h3>📬 Complete Your Order Via:</h3>
                    <div className="payment-contact-links">
                        <a href="mailto:Toniaflora2024@gmail.com" className="payment-contact-link">
                            <span>📧</span>
                            Toniaflora2024@gmail.com
                        </a>
                        <a
                            href="https://t.me/+12798007315"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="payment-contact-link"
                        >
                            <span>💬</span>
                            Telegram: +12798007315
                        </a>
                    </div>
                </div>

                <div className="payment-actions">
                    <Link to="/" className="btn btn-primary">
                        🏠 Back to Home
                    </Link>
                    <a href="mailto:Toniaflora2024@gmail.com" className="btn btn-outline">
                        📧 Email Us
                    </a>
                </div>
            </div>
        </div>
    )
}

export default PaymentPage
