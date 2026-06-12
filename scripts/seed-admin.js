// Run once after migrations: node scripts/seed-admin.js
// Requires DATABASE_URL set in .env.local (mysql://user:pass@host:3306/dbname)

const mysql  = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const fs     = require('fs');
const path   = require('path');

function loadEnv() {
  const envPath = path.resolve(__dirname, '../.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnv();

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  console.error('ERROR: DATABASE_URL is not set in .env.local');
  process.exit(1);
}

const ADMIN_EMAIL    = 'admin@hireandhire.in';
const ADMIN_PASSWORD = 'Admin@HnH2024';
const BCRYPT_ROUNDS  = 12;

async function seed() {
  const conn = await mysql.createConnection(DATABASE_URL);
  try {
    const id           = require('crypto').randomUUID();
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, BCRYPT_ROUNDS);

    const [rows] = await conn.execute(
      'SELECT id FROM hnh_admins WHERE email = ?',
      [ADMIN_EMAIL]
    );

    if (rows.length > 0) {
      await conn.execute(
        'UPDATE hnh_admins SET password_hash = ? WHERE email = ?',
        [passwordHash, ADMIN_EMAIL]
      );
      console.log(`✓ Admin user updated: ${ADMIN_EMAIL}`);
    } else {
      await conn.execute(
        'INSERT INTO hnh_admins (id, email, password_hash) VALUES (?, ?, ?)',
        [id, ADMIN_EMAIL, passwordHash]
      );
      console.log(`✓ Admin user created: ${ADMIN_EMAIL}`);
    }

    console.log(`  Password: ${ADMIN_PASSWORD}`);
    console.log('  Change this password after first login!');
  } finally {
    await conn.end();
  }
}

seed().catch((err) => {
  console.error('Seed failed:', err.message);
  process.exit(1);
});
