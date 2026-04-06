/**
 * Insert the 18 extra users (Carlsberg, ITC, test franchise) into trng_users.
 * Uses the same DB as the app so they show in Admin → Manage Users.
 * Run from backend: node scripts/run-insert-extra-users.js
 */

const path = require('path');
const fs = require('fs');
const mysql = require('mysql2/promise');

require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { dbConfig } = require('../config/db');

const SQL_FILE = path.join(__dirname, 'insert-19-users-564-581.sql');

async function run() {
  console.log('Database:', dbConfig.database);
  if (!fs.existsSync(SQL_FILE)) {
    console.error('SQL file not found:', SQL_FILE);
    process.exit(1);
  }
  const sql = fs.readFileSync(SQL_FILE, 'utf8');
  const conn = await mysql.createConnection({
    ...dbConfig,
    multipleStatements: true
  });
  try {
    const [before] = await conn.query('SELECT COUNT(*) AS c FROM trng_users');
    const countBefore = before[0].c;
    console.log('Rows before:', countBefore);

    await conn.query(sql);

    const [after] = await conn.query('SELECT COUNT(*) AS c FROM trng_users');
    console.log('Rows after:', after[0].c);
    console.log('Done. Refresh Admin → Manage Users.');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await conn.end();
  }
}

run();
