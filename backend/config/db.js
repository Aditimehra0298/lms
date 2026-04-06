/**
 * MySQL Database Configuration
 * Compatible with existing PHP/MySQL database (trng_users table)
 */

const path = require('path');
const fs = require('fs');
const mysql = require('mysql2/promise');

const envPath = path.join(__dirname, '..', '.env');
require('dotenv').config({ path: envPath });

// Fallback: if DB_PASSWORD still empty, read .env file directly (fixes loading issues)
let dbPassword = process.env.DB_PASSWORD;
if (!dbPassword && fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, 'utf8');
  const match = content.match(/^\s*DB_PASSWORD\s*=\s*(.*)/m);
  if (match) {
    dbPassword = match[1].trim().replace(/^["']|["']$/g, '');
    if (dbPassword) process.env.DB_PASSWORD = dbPassword;
  }
}

if (!dbPassword && (!process.env.DB_HOST || process.env.DB_HOST === 'localhost')) {
  console.error('\n❌ DB_PASSWORD is empty. Edit backend/.env and set: DB_PASSWORD=your_mysql_password\n');
}
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT, 10) || 3306,
  user: process.env.DB_USER || 'root',
  password: dbPassword || '',
  database: process.env.DB_NAME || 'sft_trainings',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: parseInt(process.env.DB_CONNECT_TIMEOUT_MS, 10) || 10000
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Test database connection
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ MySQL Database connected successfully!');
    console.log(`   Database: ${dbConfig.database}`);
    console.log(`   Host: ${dbConfig.host}:${dbConfig.port}`);
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    console.log('\n📝 Please update database credentials in backend/config/db.js');
    console.log('   Get these from your senior:\n');
    console.log('   - DB_HOST (e.g., localhost or server IP)');
    console.log('   - DB_USER (database username)');
    console.log('   - DB_PASSWORD (database password)');
    console.log('   - DB_NAME (database name)\n');
    return false;
  }
};

module.exports = { pool, testConnection, dbConfig };
