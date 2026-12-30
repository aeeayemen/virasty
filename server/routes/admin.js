const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { getPool } = require('../db');
const { authenticateJWT } = require('../middleware/auth');

const router = express.Router();

const uploadDir = path.join(__dirname, '..', '..', 'uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => {
    const ext = path.extname(file.originalname || '.png').toLowerCase();
    const safeName = `virasty-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`;
    cb(null, safeName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_, file, cb) => {
    const allowed = ['.png', '.jpg', '.jpeg', '.webp', '.svg'];
    const ext = path.extname(file.originalname || '').toLowerCase();
    cb(null, allowed.includes(ext));
  }
});

// Auth: Login
router.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'البريد الإلكتروني وكلمة المرور مطلوبان' });
    }

    const db = getPool();
    const [[user]] = await db.query('SELECT * FROM users WHERE email = ? LIMIT 1', [email.trim()]);
    if (!user) {
      return res.status(401).json({ error: 'بيانات الدخول غير صحيحة' });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'بيانات الدخول غير صحيحة' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, name: user.name, role: user.role },
      process.env.JWT_SECRET || 'virasty_dev_secret',
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    return res.json({
      access_token: token,
      token_type: 'Bearer',
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ error: 'خطأ في الخادم' });
  }
});

// Auth: Current user
router.get('/auth/me', authenticateJWT, (req, res) => {
  return res.json({ user: req.user });
});

// Protected Admin Routes
router.use('/admin', authenticateJWT);

router.get('/admin/stats', async (_, res) => {
  try {
    const db = getPool();
    const [[clicksRow]] = await db.query('SELECT COALESCE(SUM(clicks_count), 0) AS total_clicks FROM download_links');
    const [[linksRow]] = await db.query('SELECT COUNT(*) AS total_links, SUM(CASE WHEN is_disabled = 0 THEN 1 ELSE 0 END) AS active_links FROM download_links');
    const [[shotsRow]] = await db.query('SELECT COUNT(*) AS total_screenshots FROM screenshots WHERE is_active = 1');
    const [[transRow]] = await db.query('SELECT COUNT(*) AS total_translations FROM translations');
    const [topLinks] = await db.query(`
      SELECT dl.id, dl.store_name_key, dl.badge_key, dl.url, dl.clicks_count, dl.is_disabled,
             p.slug AS platform_slug, ac.title_key AS card_title_key
      FROM download_links dl
      JOIN app_cards ac ON ac.id = dl.card_id
      JOIN platforms p ON p.id = ac.platform_id
      ORDER BY dl.clicks_count DESC, dl.id ASC
      LIMIT 10
    `);

    return res.json({
      total_clicks: Number(clicksRow.total_clicks || 0),
      total_links: Number(linksRow.total_links || 0),
      active_links: Number(linksRow.active_links || 0),
      total_screenshots: Number(shotsRow.total_screenshots || 0),
      total_translations: Number(transRow.total_translations || 0),
      top_links: topLinks
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/admin/settings', async (_, res) => {
  try {
    const db = getPool();
    const [[settings]] = await db.query('SELECT * FROM site_settings LIMIT 1');
    return res.json({ settings });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.put('/admin/settings', async (req, res) => {
  try {
    const { logo_path, next_logo_path, favicon_path, virasty_url, preloader_enabled } = req.body || {};
    const db = getPool();
    await db.query(
      'UPDATE site_settings SET logo_path = ?, next_logo_path = ?, favicon_path = ?, virasty_url = ?, preloader_enabled = ? WHERE id = 1',
      [logo_path, next_logo_path, favicon_path, virasty_url, preloader_enabled ? 1 : 0]
    );
    const [[settings]] = await db.query('SELECT * FROM site_settings LIMIT 1');
    return res.json({ settings });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/admin/links', async (_, res) => {
  try {
    const db = getPool();
    const [cards] = await db.query(`
      SELECT ac.*, p.slug AS platform_slug
      FROM app_cards ac
      JOIN platforms p ON p.id = ac.platform_id
      ORDER BY p.sort_order ASC, ac.sort_order ASC
    `);
    const [links] = await db.query('SELECT * FROM download_links ORDER BY card_id ASC, sort_order ASC, id ASC');
    return res.json({ cards, links });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.post('/admin/links', async (req, res) => {
  try {
    const { card_id, store_name_key, icon_class, url, badge_key, button_style, is_disabled, sort_order } = req.body || {};
    if (!card_id || !store_name_key || !url) {
      return res.status(400).json({ error: 'بيانات الرابط غير مكتملة' });
    }
    const db = getPool();
    const [result] = await db.query(
      'INSERT INTO download_links (card_id, store_name_key, icon_class, url, badge_key, button_style, is_disabled, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [card_id, store_name_key, icon_class || 'fa-solid fa-download', url, badge_key || 'APK', button_style || 'default', is_disabled ? 1 : 0, Number(sort_order || 99)]
    );
    const [[created]] = await db.query('SELECT * FROM download_links WHERE id = ?', [result.insertId]);
    return res.status(201).json({ link: created });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.put('/admin/links/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { store_name_key, icon_class, url, badge_key, button_style, is_disabled, sort_order } = req.body || {};
    const db = getPool();
    await db.query(
      'UPDATE download_links SET store_name_key = ?, icon_class = ?, url = ?, badge_key = ?, button_style = ?, is_disabled = ?, sort_order = ? WHERE id = ?',
      [store_name_key, icon_class, url, badge_key, button_style, is_disabled ? 1 : 0, Number(sort_order || 0), id]
    );
    const [[updated]] = await db.query('SELECT * FROM download_links WHERE id = ?', [id]);
    return res.json({ link: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.patch('/admin/links/:id/toggle', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const db = getPool();
    await db.query('UPDATE download_links SET is_disabled = NOT is_disabled WHERE id = ?', [id]);
    const [[updated]] = await db.query('SELECT * FROM download_links WHERE id = ?', [id]);
    return res.json({ link: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.delete('/admin/links/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const db = getPool();
    await db.query('DELETE FROM download_links WHERE id = ?', [id]);
    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/admin/screenshots', async (_, res) => {
  try {
    const db = getPool();
    const [screenshots] = await db.query('SELECT * FROM screenshots ORDER BY sort_order ASC, id ASC');
    return res.json({ screenshots });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.post('/admin/screenshots', async (req, res) => {
  try {
    const { screen_type, title_key, desc_key, image_path, sort_order, is_active } = req.body || {};
    const db = getPool();
    const [result] = await db.query(
      'INSERT INTO screenshots (screen_type, title_key, desc_key, image_path, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?)',
      [screen_type || 'custom', title_key, desc_key, image_path || null, Number(sort_order || 99), is_active === false ? 0 : 1]
    );
    const [[created]] = await db.query('SELECT * FROM screenshots WHERE id = ?', [result.insertId]);
    return res.status(201).json({ screenshot: created });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.put('/admin/screenshots/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { screen_type, title_key, desc_key, image_path, sort_order, is_active } = req.body || {};
    const db = getPool();
    await db.query(
      'UPDATE screenshots SET screen_type = ?, title_key = ?, desc_key = ?, image_path = ?, sort_order = ?, is_active = ? WHERE id = ?',
      [screen_type, title_key, desc_key, image_path || null, Number(sort_order || 0), is_active ? 1 : 0, id]
    );
    const [[updated]] = await db.query('SELECT * FROM screenshots WHERE id = ?', [id]);
    return res.json({ screenshot: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.delete('/admin/screenshots/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const db = getPool();
    await db.query('DELETE FROM screenshots WHERE id = ?', [id]);
    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/admin/translations', async (_, res) => {
  try {
    const db = getPool();
    const [translations] = await db.query('SELECT * FROM translations ORDER BY t_group ASC, id ASC');
    return res.json({ translations });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.put('/admin/translations/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { ar, fa, en } = req.body || {};
    const db = getPool();
    await db.query('UPDATE translations SET ar = ?, fa = ?, en = ? WHERE id = ?', [ar, fa, en, id]);
    const [[updated]] = await db.query('SELECT * FROM translations WHERE id = ?', [id]);
    return res.json({ translation: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.post('/admin/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'لم يتم رفع ملف صالح' });
  }
  return res.json({ path: `uploads/${req.file.filename}` });
});

module.exports = router;
