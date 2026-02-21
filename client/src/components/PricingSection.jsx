import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

// Fallback plans data (used when DB is not connected)
const FALLBACK_PLANS = [
    {
        slug: 'starter',
        name: 'Starter Spark',
        price: '10.00',
        description: 'Perfect for small websites just getting started with SEO.',
        features: ['5 Keywords Optimized', 'On-Page SEO Audit', 'Meta Tags Setup', 'Google Analytics Setup', 'Monthly Report'],
        icon: '⚡',
        color: 'rgba(16, 185, 129, 0.15)',
    },
    {
        slug: 'growth',
        name: 'Growth Engine',
        price: '20.00',
        description: 'Ideal for growing businesses looking to expand online.',
        features: ['15 Keywords Optimized', 'Full On-Page SEO', 'Link Building (5/month)', 'Content Strategy', 'Bi-weekly Reports', 'Google My Business'],
        icon: '📈',
        color: 'rgba(59, 130, 246, 0.15)',
    },
    {
        slug: 'pro',
        name: 'Pro Ranker',
        price: '40.00',
        description: 'Advanced SEO for businesses ready to dominate their niche.',
        features: ['30 Keywords Optimized', 'Technical SEO Audit', 'Link Building (15/mo)', 'Content Creation (2 Articles)', 'Weekly Reports', 'Competitor Analysis'],
        icon: '🏆',
        color: 'rgba(168, 85, 247, 0.15)',
        popular: true,
    },
    {
        slug: 'business',
        name: 'Business Dominator',
        price: '80.00',
        description: 'Comprehensive SEO for established businesses.',
        features: ['60 Keywords Optimized', 'Full Technical SEO', 'Link Building (30/mo)', 'Content Creation (5 Articles)', 'Daily Monitoring', 'Local & E-commerce SEO'],
        icon: '💼',
        color: 'rgba(245, 158, 11, 0.15)',
    },
    {
        slug: 'ultimate',
        name: 'Ultimate Authority',
        price: '100.00',
        description: 'The complete SEO powerhouse for market authority.',
        features: ['Unlimited Keywords', 'Enterprise SEO Strategy', 'Link Building (60/mo)', 'Content Creation (10 Articles)', '24/7 Monitoring & Support', 'International SEO'],
        icon: '👑',
        color: 'rgba(239, 68, 68, 0.15)',
    },
]

const PLAN_META = {
    starter: { icon: '⚡', color: 'rgba(16, 185, 129, 0.15)' },
    growth: { icon: '📈', color: 'rgba(59, 130, 246, 0.15)' },
    pro: { icon: '🏆', color: 'rgba(168, 85, 247, 0.15)', popular: true },
    business: { icon: '💼', color: 'rgba(245, 158, 11, 0.15)' },
    ultimate: { icon: '👑', color: 'rgba(239, 68, 68, 0.15)' },
}

function PricingSection() {
    const [plans, setPlans] = useState(FALLBACK_PLANS)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        axios.get('/api/plans')
            .then(res => {
                if (res.data?.data?.length > 0) {
                    const enriched = res.data.data.map(p => ({
                        ...p,
                        features: Array.isArray(p.features) ? p.features : JSON.parse(p.features || '[]'),
                        ...(PLAN_META[p.slug] || { icon: '⭐', color: 'rgba(108,99,255,0.15)' }),
                    }))
                    setPlans(enriched)
                }
            })
            .catch(() => {
                // Use fallback plans silently
            })
            .finally(() => setLoading(false))
    }, [])

    const handleCardClick = (slug) => {
        navigate(`/checkout/${slug}`)
    }

    return (
        <section className="pricing" id="pricing">
            <div className="container">
                <div className="section-header">
                    <div className="badge badge-primary" style={{ marginBottom: '16px' }}>💰 Pricing Plans</div>
                    <h2 className="section-title">
                        Choose Your <span>SEO Plan</span>
                    </h2>
                    <p className="section-subtitle">
                        Affordable, results-driven SEO packages designed to match your budget and growth goals.
                    </p>
                </div>

                {loading ? (
                    <div className="spinner-container">
                        <div className="spinner"></div>
                        <p style={{ color: 'var(--text-muted)' }}>Loading plans...</p>
                    </div>
                ) : (
                    <div className="pricing-grid">
                        {plans.map((plan) => (
                            <div
                                key={plan.slug}
                                className={`pricing-card ${plan.popular ? 'popular' : ''}`}
                                onClick={() => handleCardClick(plan.slug)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => e.key === 'Enter' && handleCardClick(plan.slug)}
                                id={`plan-${plan.slug}`}
                                aria-label={`Select ${plan.name} plan for $${parseFloat(plan.price).toFixed(0)}`}
                            >
                                {plan.popular && <span className="popular-badge">Most Popular</span>}

                                <div className="plan-icon" style={{ background: plan.color }}>
                                    {plan.icon}
                                </div>

                                <div className="plan-name">{plan.name}</div>
                                <p className="plan-description">{plan.description}</p>

                                <div className="plan-price">
                                    <span className="price-currency">$</span>
                                    <span className="price-amount">{parseFloat(plan.price).toFixed(0)}</span>
                                    <span className="price-period">/mo</span>
                                </div>

                                <ul className="plan-features">
                                    {(plan.features || []).map((feature, i) => (
                                        <li key={i}>
                                            <span className="feature-check">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <button className="card-btn">
                                    Get Started →
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}

export default PricingSection
