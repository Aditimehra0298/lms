/**
 * Run insert-missing-trainings-65-71.sql using the app's DB config.
 * From repo root: node backend/scripts/run-insert-missing-trainings.js
 * Or from backend: node scripts/run-insert-missing-trainings.js
 */
const path = require('path');
const fs = require('fs');

const backendDir = path.resolve(__dirname, '..');
require('dotenv').config({ path: path.join(backendDir, '.env') });

const mysql = require('mysql2/promise');

async function main() {
  const config = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'sft_trainings',
    multipleStatements: true
  };

  if (!config.password) {
    console.error('DB_PASSWORD not set. Configure backend/.env (see .env.example).');
    process.exit(1);
  }

  const sqlPath = path.join(__dirname, 'insert-missing-trainings-65-71.sql');
  let sql = fs.readFileSync(sqlPath, 'utf8');
  sql = sql.replace(/^--.*$/gm, '').replace(/SET NAMES\s+\S+\s*;/g, '').trim();

  const conn = await mysql.createConnection(config);
  try {
    await conn.query(sql);
    console.log('Inserted 7 missing trainings (65–71). Manage Training should now show 71 rows.');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await conn.end();
  }
}

main();
