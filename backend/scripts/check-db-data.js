#!/usr/bin/env node
/**
 * Check if key tables exist and have data. Uses backend/.env.
 * Run: node scripts/check-db-data.js
 */

require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'axgvfugpcw',
};

async function main() {
  let conn;
  try {
    conn = await mysql.createConnection(config);
    const db = config.database;

    const tables = [
      'trng_roles',
      'trng_users',
      'trng_course_tbl',
      'trng_category_tbl',
      'trng_course_training_tbl',
      'trng_enroll_candidate_tbl',
    ];

    console.log('Checking tables in database:', db);
    console.log('');

    let hasData = true;
    for (const table of tables) {
      try {
        const [rows] = await conn.execute(`SELECT COUNT(*) AS cnt FROM \`${table}\``);
        const count = rows[0].cnt;
        console.log(`  ${table}: ${count} rows`);
        if (count === 0 && ['trng_roles', 'trng_users', 'trng_course_tbl'].includes(table)) {
          hasData = false;
        }
      } catch (e) {
        console.log(`  ${table}: MISSING or error (${e.message})`);
        hasData = false;
      }
    }

    console.log('');
    if (!hasData) {
      console.log('❌ Database is empty or missing tables. Import the dump:');
      console.log('   cd backend && ./scripts/import-sql-dump.sh --file "../axgvfugpcw (2).sql" --db axgvfugpcw --fresh --yes');
      console.log('   Then: mysql -u root -p axgvfugpcw < backend/scripts/axgvfugpcw-admin-views.sql');
      process.exit(1);
    }
    console.log('✅ Database has data.');
    process.exit(0);
  } catch (err) {
    console.error('Connection error:', err.message);
    process.exit(1);
  } finally {
    if (conn) await conn.end();
  }
}

main();
