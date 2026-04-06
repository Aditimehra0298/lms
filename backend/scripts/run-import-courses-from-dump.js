/**
 * Import course data from import-all-courses-from-dump.sql into trng_course_tbl.
 * This populates course_id and course_name so Manage Training shows course titles for all rows.
 * From repo root: node backend/scripts/run-import-courses-from-dump.js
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

  const sqlPath = path.join(__dirname, 'import-all-courses-from-dump.sql');
  if (!fs.existsSync(sqlPath)) {
    console.error('File not found:', sqlPath);
    process.exit(1);
  }

  let sql = fs.readFileSync(sqlPath, 'utf8');
  sql = sql.replace(/^--.*$/gm, '').replace(/SET NAMES\s+\S+\s*;/g, '').trim();

  const conn = await mysql.createConnection(config);
  try {
    await conn.query(sql);
    console.log('Course import completed. trng_course_tbl now has course names from the dump. Manage Training should show course titles for all rows.');
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  } finally {
    await conn.end();
  }
}

main();
