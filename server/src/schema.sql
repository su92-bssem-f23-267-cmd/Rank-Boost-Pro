-- Create Plans Table
CREATE TABLE IF NOT EXISTS plans (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  description TEXT,
  features JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Seed the 5 SEO Plans
INSERT INTO plans (slug, name, price, description, features) VALUES
(
  'starter',
  'Starter Spark',
  10.00,
  'Perfect for small websites just getting started with SEO.',
  '["5 Keywords Optimized", "On-Page SEO Audit", "Meta Tags Setup", "Google Analytics Setup", "Monthly Report"]'
),
(
  'growth',
  'Growth Engine',
  20.00,
  'Ideal for growing businesses looking to expand their online presence.',
  '["15 Keywords Optimized", "Full On-Page SEO", "Link Building (5/month)", "Content Strategy", "Bi-weekly Reports", "Google My Business Setup"]'
),
(
  'pro',
  'Pro Ranker',
  40.00,
  'Advanced SEO for businesses ready to dominate their niche.',
  '["30 Keywords Optimized", "Technical SEO Audit", "Link Building (15/month)", "Content Creation (2 Articles)", "Weekly Reports", "Competitor Analysis", "Schema Markup"]'
),
(
  'business',
  'Business Dominator',
  80.00,
  'Comprehensive SEO solution for established businesses with competitive markets.',
  '["60 Keywords Optimized", "Full Technical SEO", "Link Building (30/month)", "Content Creation (5 Articles)", "Daily Monitoring", "Advanced Analytics", "Local SEO", "E-commerce SEO"]'
),
(
  'ultimate',
  'Ultimate Authority',
  100.00,
  'The complete SEO powerhouse for brands that demand market authority.',
  '["Unlimited Keywords", "Enterprise SEO Strategy", "Link Building (60/month)", "Content Creation (10 Articles)", "24/7 Monitoring & Support", "Custom Dashboard", "International SEO", "Video SEO", "Brand Mentions Tracking"]'
)
ON CONFLICT (slug) DO UPDATE
  SET name = EXCLUDED.name,
      price = EXCLUDED.price,
      description = EXCLUDED.description,
      features = EXCLUDED.features;
