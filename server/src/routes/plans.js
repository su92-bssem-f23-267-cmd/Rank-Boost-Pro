const express = require('express');
const router = express.Router();
const pool = require('../db');

// GET /api/plans - Fetch all plans
router.get('/', async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT id, slug, name, price, description, features FROM plans ORDER BY price ASC'
    );
    res.json({ success: true, data: result.rows });
  } catch (err) {
    next(err);
  }
});

// GET /api/plans/:slug - Fetch single plan by slug
router.get('/:slug', async (req, res, next) => {
  try {
    const { slug } = req.params;

    // Validate slug format
    const validSlugs = ['starter', 'growth', 'pro', 'business', 'ultimate'];
    if (!validSlugs.includes(slug.toLowerCase())) {
      return res.status(404).json({ success: false, message: `Plan "${slug}" not found.` });
    }

    const result = await pool.query(
      'SELECT id, slug, name, price, description, features FROM plans WHERE slug = $1',
      [slug.toLowerCase()]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: `Plan "${slug}" not found.` });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
