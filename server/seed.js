require('dotenv').config();
const { getPool, initDatabase } = require('./db');

async function runSeed() {
  await initDatabase();
  const db = getPool();

  // Clear content tables cleanly while keeping admin users intact, then re-seed
  await db.query('SET FOREIGN_KEY_CHECKS = 0');
  await db.query('TRUNCATE TABLE download_links');
  await db.query('TRUNCATE TABLE app_cards');
  await db.query('TRUNCATE TABLE platforms');
  await db.query('TRUNCATE TABLE screenshots');
  await db.query('TRUNCATE TABLE translations');
  await db.query('TRUNCATE TABLE site_settings');
  await db.query('SET FOREIGN_KEY_CHECKS = 1');

  // Re-run initDatabase which calls seedIfEmpty on the truncated tables
  await initDatabase();

  const [[pCnt]] = await db.query('SELECT COUNT(*) AS cnt FROM platforms');
  const [[cCnt]] = await db.query('SELECT COUNT(*) AS cnt FROM app_cards');
  const [[lCnt]] = await db.query('SELECT COUNT(*) AS cnt FROM download_links');
  const [[sCnt]] = await db.query('SELECT COUNT(*) AS cnt FROM screenshots');
  const [[tCnt]] = await db.query('SELECT COUNT(*) AS cnt FROM translations');
  const [[uCnt]] = await db.query('SELECT COUNT(*) AS cnt FROM users');

  console.log('Seed completed successfully on Clever Cloud MySQL:');
  console.log(`- users: ${uCnt.cnt}`);
  console.log(`- platforms: ${pCnt.cnt}`);
  console.log(`- app_cards: ${cCnt.cnt}`);
  console.log(`- download_links: ${lCnt.cnt}`);
  console.log(`- screenshots: ${sCnt.cnt}`);
  console.log(`- translations: ${tCnt.cnt}`);

  await db.end();
}

runSeed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
