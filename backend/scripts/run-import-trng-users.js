/**
 * Import all users from trng_users (1).sql into the app database.
 * Uses the same DB config as the backend so data shows in Admin → Manage Users.
 *
 * Run from backend folder: node scripts/run-import-trng-users.js
 */

const path = require('path');
const fs = require('fs');
const mysql = require('mysql2/promise');

// Load env and db config (same as server)
const envPath = path.join(__dirname, '..', '.env');
require('dotenv').config({ path: envPath });
const { dbConfig } = require('../config/db');

const SQL_FILE = path.join(__dirname, '..', '..', 'trng_users (1).sql');

async function run() {
  console.log('Database:', dbConfig.database, `(${dbConfig.host}:${dbConfig.port})`);
  if (!fs.existsSync(SQL_FILE)) {
    console.error('SQL file not found:', SQL_FILE);
    process.exit(1);
  }
  let sql = fs.readFileSync(SQL_FILE, 'utf8');
  // Remove FK constraint so CREATE TABLE works even if trng_company_tbl has different column type
  sql = sql.replace(/,?\s*CONSTRAINT `trng_users_ibfk_1` FOREIGN KEY \(`company_id`\) REFERENCES `trng_company_tbl` \(`company_id`\)/g, '');
  const conn = await mysql.createConnection({
    ...dbConfig,
    multipleStatements: true
  });
  try {
    let countBefore = 0;
    try {
      const [rows] = await conn.query('SELECT COUNT(*) AS c FROM trng_users');
      countBefore = rows && rows[0] ? rows[0].c : 0;
    } catch (_) {
      // table may not exist yet
    }
    console.log('Rows in trng_users before import:', countBefore);

    console.log('Running full import (DROP + CREATE + INSERT)...');
    await conn.query(sql);

    const [after] = await conn.query('SELECT COUNT(*) AS c FROM trng_users');
    const countAfter = after[0].c;
    console.log('Rows in trng_users after:', countAfter);
    console.log('Done. Refresh Admin → Manage Users to see all', countAfter, 'users.');
  } catch (err) {
    console.error('Import failed:', err.message);
    process.exit(1);
  } finally {
    await conn.end();
  }
}

run();
