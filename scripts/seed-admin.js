// node scripts/seed-admin.js
// Creates or updates the admin user in hnh_admins.

const { Client } = require('pg');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const fs     = require('fs');
const path   = require('path');

function loadEnv() {
  const envPath = path.resolve(__dirname, '../.env.local');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const eq = t.indexOf('=');
    if (eq === -1) continue;
    const k = t.slice(0, eq).trim();
    const v = t.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (!process.env[k]) process.env[k] = v;
  }
}
loadEnv();

const DB = process.env.DATABASE_URL;
if (!DB) { console.error('DATABASE_URL not set'); process.exit(1); }

const ADMIN_EMAIL    = 'admin@hireandhire.in';
const ADMIN_PASSWORD = 'Admin@HnH2024';

async function seed() {
  const client = new Client({ connectionString: DB });
  await client.connect();

  const hash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  const { rows } = await client.query('SELECT id FROM hnh_admins WHERE email = $1', [ADMIN_EMAIL]);

  if (rows.length > 0) {
    await client.query('UPDATE hnh_admins SET password_hash = $1 WHERE email = $2', [hash, ADMIN_EMAIL]);
    console.log(`✓ Admin updated: ${ADMIN_EMAIL}`);
  } else {
    const id = crypto.randomUUID();
    await client.query(
      'INSERT INTO hnh_admins (id, email, password_hash) VALUES ($1, $2, $3)',
      [id, ADMIN_EMAIL, hash]
    );
    console.log(`✓ Admin created: ${ADMIN_EMAIL}`);
  }

  console.log(`  Password: ${ADMIN_PASSWORD}`);
  await client.end();
}

seed().catch(e => { console.error('Seed failed:', e.message); process.exit(1); });
