const express = require('express');
const { getPool } = require('../db');

const router = express.Router();

router.get('/site', async (req, res) => {
  try {
    const db = getPool();

    const [[settings]] = await db.query('SELECT * FROM site_settings LIMIT 1');
    const [platforms] = await db.query(
      'SELECT * FROM platforms WHERE is_active = 1 ORDER BY sort_order ASC, id ASC'
    );
    const [cards] = await db.query(
      'SELECT * FROM app_cards WHERE is_active = 1 ORDER BY sort_order ASC, id ASC'
    );
    const [links] = await db.query(
      'SELECT * FROM download_links ORDER BY sort_order ASC, id ASC'
    );
    const [screenshots] = await db.query(
      'SELECT * FROM screenshots WHERE is_active = 1 ORDER BY sort_order ASC, id ASC'
    );
    const [translationRows] = await db.query('SELECT t_key, ar, fa, en FROM translations');

    const translations = { ar: {}, fa: {}, en: {} };
    for (const row of translationRows) {
      translations.ar[row.t_key] = row.ar;
      translations.fa[row.t_key] = row.fa;
      translations.en[row.t_key] = row.en;
    }

    const linksByCard = {};
    for (const link of links) {
      if (!linksByCard[link.card_id]) linksByCard[link.card_id] = [];
      linksByCard[link.card_id].push(link);
    }

    const cardsByPlatform = {};
    for (const card of cards) {
      if (!cardsByPlatform[card.platform_id]) cardsByPlatform[card.platform_id] = [];
      cardsByPlatform[card.platform_id].push({
        ...card,
        links: linksByCard[card.id] || []
      });
    }

    const structuredPlatforms = platforms.map((p) => ({
      ...p,
      cards: cardsByPlatform[p.id] || []
    }));

    return res.json({
      settings: settings || null,
      platforms: structuredPlatforms,
      screenshots,
      translations
    });
  } catch (err) {
    console.error('Error in GET /api/v1/site:', err.message);
    return res.status(500).json({ error: 'Database unavailable', details: err.message });
  }
});

router.post('/links/:id/click', async (req, res) => {
  try {
    const linkId = Number(req.params.id);
    if (!Number.isInteger(linkId) || linkId <= 0) {
      return res.status(400).json({ error: 'Invalid link id' });
    }
    const db = getPool();
    await db.query('UPDATE download_links SET clicks_count = clicks_count + 1 WHERE id = ?', [linkId]);
    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to track click' });
  }
});

module.exports = router;
