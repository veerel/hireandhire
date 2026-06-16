// node scripts/migrate.js
// Runs all PostgreSQL migrations against DATABASE_URL in .env.local

const { Client } = require('pg');
const fs   = require('fs');
const path = require('path');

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

const MIGRATIONS = [
  '001_create_users.sql',
  '002_create_blogs.sql',
  '003_create_testimonials.sql',
  '004_create_packages.sql',
  '005_create_enquiries.sql',
];

async function migrate() {
  const client = new Client({ connectionString: DB });
  await client.connect();

  for (const file of MIGRATIONS) {
    const sql = fs.readFileSync(path.resolve(__dirname, '../migrations', file), 'utf8');
    await client.query(sql);
    console.log(`✓ ${file}`);
  }

  console.log('\n✓ All migrations complete.');
  await client.end();
}

migrate().catch(e => { console.error('Migration failed:', e.message); process.exit(1); });
