import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'

// Fallback plans data
const PLANS_DATA = {
    starter: { name: 'Starter Spark', price: 10, icon: '⚡', color: 'rgba(16, 185, 129, 0.15)', features: ['5 Keywords Optimized', 'On-Page SEO Audit', 'Meta Tags Setup', 'Google Analytics Setup', 'Monthly Report'] },
    growth: { name: 'Growth Engine', price: 20, icon: '📈', color: 'rgba(59, 130, 246, 0.15)', features: ['15 Keywords Optimized', 'Full On-Page SEO', 'Link Building (5/month)', 'Content Strategy', 'Bi-weekly Reports', 'Google My Business'] },
    pro: { name: 'Pro Ranker', price: 40, icon: '🏆', color: 'rgba(168, 85, 247, 0.15)', features: ['30 Keywords Optimized', 'Technical SEO Audit', 'Link Building (15/mo)', 'Content Creation (2 Articles)', 'Weekly Reports', 'Competitor Analysis'] },
    business: { name: 'Business Dominator', price: 80, icon: '💼', color: 'rgba(245, 158, 11, 0.15)', features: ['60 Keywords Optimized', 'Full Technical SEO', 'Link Building (30/mo)', 'Content Creation (5 Articles)', 'Daily Monitoring', 'Local & E-commerce SEO'] },
    ultimate: { name: 'Ultimate Authority', price: 100, icon: '👑', color: 'rgba(239, 68, 68, 0.15)', features: ['Unlimited Keywords', 'Enterprise SEO Strategy', 'Link Building (60/mo)', 'Content Creation (10 Articles)', '24/7 Monitoring & Support', 'International SEO'] },
}

function CheckoutPage() {
    const { plan } = useParams()
    const navigate = useNavigate()
    const [planData, setPlanData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [notFound, setNotFound] = useState(false)

    useEffect(() => {
        // Try fetching from API first
        axios.get(`/api/plans/${plan}`)
            .then(res => {
                const d = res.data.data
                const icon = PLANS_DATA[d.slug]?.icon || '⭐'
                const color = PLANS_DATA[d.slug]?.color || 'rgba(108,99,255,0.15)'
                const features = Array.isArray(d.features) ? d.features : JSON.parse(d.features || '[]')
                setPlanData({ ...d, icon, color, features })
            })
            .catch(err => {
                if (err.response?.status === 404 || !PLANS_DATA[plan]) {
                    setNotFound(true)
                } else {
                    // Use fallback
                    if (PLANS_DATA[plan]) {
                        setPlanData({ slug: plan, ...PLANS_DATA[plan] })
                    } else {
                        setNotFound(true)
                    }
                }
            })
            .finally(() => setLoading(false))
    }, [plan])

    // Also set page title
    useEffect(() => {
        if (planData) {
            document.title = `${planData.name} | Checkout – Rank Boost Pro`
        }
    }, [planData])

    // Redirect to 404 if plan not found
    useEffect(() => {
        if (notFound) {
            navigate('/404', { replace: true })
        }
    }, [notFound, navigate])

    if (loading) {
        return (
            <div className="checkout-page">
                <div className="container">
                    <div className="spinner-container">
                        <div className="spinner"></div>
                        <p style={{ color: 'var(--text-muted)' }}>Loading your plan...</p>
                    </div>
                </div>
            </div>
        )
    }

    if (!planData) return null

    const price = parseFloat(planData.price)
    const tax = +(price * 0.00).toFixed(2) // 0% tax displayed
    const total = price + tax

    return (
        <div className="checkout-page">
            <div className="container">
                <div className="checkout-header">
                    <div className="badge badge-primary" style={{ marginBottom: '12px' }}>🛒 Checkout</div>
                    <h1>{planData.name} Plan</h1>
                    <p>Review your order and proceed to payment</p>
                </div>

                <div className="checkout-grid">
                    {/* Left – Plan Summary */}
                    <div className="checkout-summary">
                        <h2>📋 Plan Details</h2>
                        <div className="plan-detail-card">
                            <div className="plan-detail-header">
                                <div className="plan-detail-icon" style={{ background: planData.color }}>
                                    {planData.icon}
                                </div>
                                <div className="plan-detail-info">
                                    <h3>{planData.name}</h3>
                                    <p>{planData.description || 'Professional SEO services package'}</p>
                                </div>
                            </div>
                            <ul className="plan-features-list">
                                {(planData.features || []).map((f, i) => (
                                    <li key={i}>
                                        <span style={{ color: 'var(--accent)', flexShrink: 0 }}>✓</span>
                                        {f}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div style={{
                            background: 'rgba(108,99,255,0.06)',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--radius-md)',
                            padding: '20px 24px',
                        }}>
                            <h4 style={{ color: 'var(--text-primary)', fontWeight: 700, marginBottom: '12px', fontSize: '0.95rem' }}>
                                What happens next?
                            </h4>
                            <ol style={{ paddingLeft: '20px', color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 2 }}>
                                <li>Complete payment</li>
                                <li>Receive confirmation email within minutes</li>
                                <li>Our SEO team contacts you within 24 hours</li>
                                <li>SEO campaign starts within 48 hours</li>
                            </ol>
                        </div>
                    </div>

                    {/* Right – Order Box */}
                    <div className="order-box">
                        <h2>🧾 Order Summary</h2>

                        <div className="order-line">
                            <span className="order-label">Plan</span>
                            <span className="order-value">{planData.name}</span>
                        </div>
                        <div className="order-line">
                            <span className="order-label">Billing</span>
                            <span className="order-value">Monthly</span>
                        </div>
                        <div className="order-line">
                            <span className="order-label">Price</span>
                            <span className="order-value">${price.toFixed(2)}</span>
                        </div>
                        <div className="order-line">
                            <span className="order-label">Tax</span>
                            <span className="order-value">$0.00</span>
                        </div>

                        <div className="order-line order-total">
                            <span className="order-label">Total Due</span>
                            <span className="order-value">${total.toFixed(2)}</span>
                        </div>

                        <div className="order-note">
                            🔒 Your payment is encrypted and completely secure.
                        </div>

                        <button
                            className="btn btn-primary proceed-btn"
                            onClick={() => navigate('/payment')}
                            id="proceed-payment-btn"
                        >
                            💳 Proceed to Payment
                        </button>

                        <Link
                            to="/"
                            className="btn btn-ghost"
                            style={{ width: '100%', marginTop: '12px', justifyContent: 'center' }}
                        >
                            ← Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CheckoutPage
