require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDatabase } = require('./db');
const publicRoutes = require('./routes/public');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// Static assets & pages
const rootDir = path.join(__dirname, '..');
app.use(express.static(rootDir));

// API routes
app.use('/api/v1', publicRoutes);
app.use('/api/v1', adminRoutes);

app.get('/api/health', (_, res) => {
  res.json({ status: 'ok', service: 'virasty-node-mysql-jwt' });
});

async function start() {
  try {
    await initDatabase();
    console.log('MySQL connected and schema/seed verified.');
  } catch (err) {
    console.warn('Warning: MySQL not reachable at startup:', err.message);
    console.warn('The static frontend & fallback mode will still work; start MySQL and restart the server for full DB persistence.');
  }

  app.listen(PORT, () => {
    console.log(`Virasty server running at http://localhost:${PORT}`);
    console.log(`Admin Dashboard at http://localhost:${PORT}/admin/login.html`);
  });
}

start();
