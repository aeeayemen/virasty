const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const {
  INITIAL_SETTINGS,
  INITIAL_PLATFORMS,
  INITIAL_CARDS,
  INITIAL_SCREENSHOTS,
  INITIAL_TRANSLATIONS
} = require('./seedData');

let pool = null;

function getPool() {
  if (!pool) {
    const host = process.env.DB_HOST || '127.0.0.1';
    const isRemote = host !== '127.0.0.1' && host !== 'localhost';
    pool = mysql.createPool({
      host,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'virasty_db',
      ssl: isRemote ? { rejectUnauthorized: false } : undefined,
      connectTimeout: 10000,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      charset: 'utf8mb4'
    });
  }
  return pool;
}

async function initDatabase() {
  const dbName = process.env.DB_NAME || 'virasty_db';
  const host = process.env.DB_HOST || '127.0.0.1';

  if (host === '127.0.0.1' || host === 'localhost') {
    const bootstrapConn = await mysql.createConnection({
      host,
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      connectTimeout: 10000,
      charset: 'utf8mb4'
    });

    await bootstrapConn.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await bootstrapConn.end();
  }

  const db = getPool();

  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(190) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(40) NOT NULL DEFAULT 'admin',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS site_settings (
      id INT AUTO_INCREMENT PRIMARY KEY,
      logo_path VARCHAR(255) NOT NULL,
      next_logo_path VARCHAR(255) NOT NULL,
      favicon_path VARCHAR(255) NOT NULL,
      virasty_url VARCHAR(255) NOT NULL,
      preloader_enabled TINYINT(1) NOT NULL DEFAULT 1,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS platforms (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(50) NOT NULL UNIQUE,
      icon_class VARCHAR(100) NOT NULL,
      sort_order INT NOT NULL DEFAULT 0,
      is_active TINYINT(1) NOT NULL DEFAULT 1
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS app_cards (
      id INT AUTO_INCREMENT PRIMARY KEY,
      platform_id INT NOT NULL,
      title_key VARCHAR(120) NOT NULL,
      meta_key VARCHAR(120) NOT NULL,
      icon_path VARCHAR(255) NOT NULL,
      is_alt_style TINYINT(1) NOT NULL DEFAULT 0,
      sort_order INT NOT NULL DEFAULT 0,
      is_active TINYINT(1) NOT NULL DEFAULT 1,
      CONSTRAINT fk_card_platform FOREIGN KEY (platform_id) REFERENCES platforms(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS download_links (
      id INT AUTO_INCREMENT PRIMARY KEY,
      card_id INT NOT NULL,
      store_name_key VARCHAR(120) NOT NULL,
      icon_class VARCHAR(100) NOT NULL,
      url VARCHAR(500) NOT NULL,
      badge_key VARCHAR(120) NOT NULL,
      button_style VARCHAR(50) NOT NULL DEFAULT 'default',
      is_disabled TINYINT(1) NOT NULL DEFAULT 0,
      clicks_count BIGINT UNSIGNED NOT NULL DEFAULT 0,
      sort_order INT NOT NULL DEFAULT 0,
      CONSTRAINT fk_link_card FOREIGN KEY (card_id) REFERENCES app_cards(id) ON DELETE CASCADE
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS screenshots (
      id INT AUTO_INCREMENT PRIMARY KEY,
      screen_type VARCHAR(60) NOT NULL DEFAULT 'custom',
      title_key VARCHAR(120) NOT NULL,
      desc_key VARCHAR(120) NOT NULL,
      image_path VARCHAR(255) NULL,
      sort_order INT NOT NULL DEFAULT 0,
      is_active TINYINT(1) NOT NULL DEFAULT 1
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS translations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      t_key VARCHAR(120) NOT NULL UNIQUE,
      t_group VARCHAR(60) NOT NULL DEFAULT 'general',
      ar TEXT NOT NULL,
      fa TEXT NOT NULL,
      en TEXT NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await seedIfEmpty(db);
}

async function seedIfEmpty(db) {
  const [[userCount]] = await db.query('SELECT COUNT(*) AS cnt FROM users');
  if (userCount.cnt === 0) {
    const hash = await bcrypt.hash('Admin@12345', 10);
    await db.query(
      'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      ['مدير فيراستي', 'admin@virasty.com', hash, 'admin']
    );
  }

  const [[settingsCount]] = await db.query('SELECT COUNT(*) AS cnt FROM site_settings');
  if (settingsCount.cnt === 0) {
    await db.query(
      'INSERT INTO site_settings (logo_path, next_logo_path, favicon_path, virasty_url, preloader_enabled) VALUES (?, ?, ?, ?, ?)',
      [
        INITIAL_SETTINGS.logo_path,
        INITIAL_SETTINGS.next_logo_path,
        INITIAL_SETTINGS.favicon_path,
        INITIAL_SETTINGS.virasty_url,
        INITIAL_SETTINGS.preloader_enabled
      ]
    );
  }

  const [[platformCount]] = await db.query('SELECT COUNT(*) AS cnt FROM platforms');
  if (platformCount.cnt === 0) {
    const platformIdBySlug = {};
    for (const p of INITIAL_PLATFORMS) {
      const [res] = await db.query(
        'INSERT INTO platforms (slug, icon_class, sort_order, is_active) VALUES (?, ?, ?, ?)',
        [p.slug, p.icon_class, p.sort_order, p.is_active]
      );
      platformIdBySlug[p.slug] = res.insertId;
    }

    for (const card of INITIAL_CARDS) {
      const platformId = platformIdBySlug[card.platform_slug];
      const [cardRes] = await db.query(
        'INSERT INTO app_cards (platform_id, title_key, meta_key, icon_path, is_alt_style, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, 1)',
        [platformId, card.title_key, card.meta_key, card.icon_path, card.is_alt_style, card.sort_order]
      );
      const cardId = cardRes.insertId;

      for (const link of card.links) {
        await db.query(
          'INSERT INTO download_links (card_id, store_name_key, icon_class, url, badge_key, button_style, is_disabled, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [cardId, link.store_name_key, link.icon_class, link.url, link.badge_key, link.button_style, link.is_disabled, link.sort_order]
        );
      }
    }
  }

  const [[shotCount]] = await db.query('SELECT COUNT(*) AS cnt FROM screenshots');
  if (shotCount.cnt === 0) {
    for (const s of INITIAL_SCREENSHOTS) {
      await db.query(
        'INSERT INTO screenshots (screen_type, title_key, desc_key, image_path, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?)',
        [s.screen_type, s.title_key, s.desc_key, s.image_path, s.sort_order, s.is_active]
      );
    }
  }

  const [[transCount]] = await db.query('SELECT COUNT(*) AS cnt FROM translations');
  if (transCount.cnt === 0) {
    for (const [k, grp, ar, fa, en] of INITIAL_TRANSLATIONS) {
      await db.query(
        'INSERT INTO translations (t_key, t_group, ar, fa, en) VALUES (?, ?, ?, ?, ?)',
        [k, grp, ar, fa, en]
      );
    }
  }
}

module.exports = { getPool, initDatabase };
