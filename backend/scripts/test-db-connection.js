#!/usr/bin/env node
/**
 * Test MySQL connection using backend/.env
 * Run: node scripts/test-db-connection.js
 * Does not log the password.
 */

require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mysql = require('mysql2/promise');

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'sft_trainings',
};

async function main() {
  console.log('Testing MySQL connection...');
  console.log(`  Host: ${config.host}:${config.port}`);
  console.log(`  User: ${config.user}`);
  console.log(`  Database: ${config.database}`);
  console.log(`  Password set: ${config.password ? 'yes' : 'no'}`);

  try {
    const conn = await mysql.createConnection(config);
    await conn.ping();
    console.log('\n✅ Connection successful.\n');
    await conn.end();
    process.exit(0);
  } catch (err) {
    console.error('\n❌ Connection failed:', err.message);
    if (err.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('\n  → Wrong username or password, or user has no access.');
      console.error('  → Edit backend/.env and set DB_USER and DB_PASSWORD correctly.');
      console.error('  → See backend/DB_SETUP.md for steps.\n');
    } else if (err.code === 'ECONNREFUSED') {
      console.error('\n  → MySQL is not running. Start MySQL (e.g. brew services start mysql).\n');
    } else if (err.code === 'ER_BAD_DB_ERROR') {
      console.error('\n  → Database "' + config.database + '" does not exist. Create it or set DB_NAME in .env.\n');
    }
    process.exit(1);
  }
}

main();
