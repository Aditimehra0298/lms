/**
 * Seed trng_discount_codes_tbl with 14 coupon entries using backend DB config (.env).
 * Run from project root: node backend/scripts/run-seed-coupons.js
 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { pool, dbConfig } = require('../config/db');

const ROWS = [
  [1, 'summer discount', '3268683', '10', '2025-07-23', '2025-07-27'],
  [2, '33 Off', '3344726', '33', '2025-07-24', '2025-09-30'],
  [3, '50 Off', '3946776', '50', '2025-07-30', '2025-11-30'],
  [4, '30 Off', '4026938', '30', '2025-08-01', '2025-09-30'],
  [5, '25 off', '4372945', '25', '2025-08-04', '2025-12-31'],
  [6, '17 Off', '5595538', '17', '2025-08-18', '2025-08-25'],
  [7, '15 Off', '8188361', '15', '2025-09-17', '2025-11-30'],
  [8, '20 Off', '8188391', '20', '2025-09-15', '2025-12-31'],
  [9, '12 Off', '8188437', '12', '2025-09-17', '2025-11-30'],
  [10, '40 Off', '1561049', '40', '2025-10-27', '2025-11-30'],
  [11, '62% off', '2494474', '62', '2025-11-01', '2025-11-30'],
  [12, '30', '3636436', '30', '2025-11-20', '2025-12-31'],
  [13, '100% off', '0877943', 'hhjhbs1234345t6y7uio', '2026-02-12', '2026-02-12'],
  [14, '100% off', '0878012', '100% off', '2026-02-12', '2026-02-12'],
];

async function run() {
  try {
    await pool.execute('DROP TABLE IF EXISTS trng_discount_codes_tbl');
    await pool.execute(`
      CREATE TABLE trng_discount_codes_tbl (
        discount_codes_id int(5) NOT NULL AUTO_INCREMENT,
        discount_title varchar(255) DEFAULT NULL,
        discount_code varchar(100) DEFAULT NULL,
        discount_value varchar(255) DEFAULT NULL,
        valid_from date DEFAULT NULL,
        valid_till date DEFAULT NULL,
        PRIMARY KEY (discount_codes_id),
        UNIQUE KEY discount_code (discount_code)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci
    `);
    console.log('Table trng_discount_codes_tbl created.');
    for (const row of ROWS) {
      await pool.execute(
        'INSERT INTO trng_discount_codes_tbl (discount_codes_id, discount_title, discount_code, discount_value, valid_from, valid_till) VALUES (?, ?, ?, ?, ?, ?)',
        row
      );
    }
    console.log(`Seeded ${ROWS.length} coupon entries into ${dbConfig.database}.trng_discount_codes_tbl`);
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

run();
