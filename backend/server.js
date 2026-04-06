/**
 * SFT LMS Backend Server
 * Node.js + Express + MySQL
 * 
 * Compatible with existing PHP/MySQL database
 * Connects to trng_users table
 */

// Load .env from backend folder (works even when run from project root)
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const express = require('express');
const cors = require('cors');
const { testConnection, pool, dbConfig } = require('./config/db');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const dataRoutes = require('./routes/data');

const app = express();
const PORT = process.env.PORT || 5001;

// CORS: set CORS_ORIGIN in .env (e.g. "http://localhost:5173,https://myapp.com")
const corsOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map(s => s.trim()).filter(Boolean)
  : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'];

app.use(cors({
  origin: corsOrigins,
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} | ${req.method} ${req.path}`);
  next();
});

// API Routes (all data from database – no hardcoded)
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

const { verifyToken: couponsVerify } = require('./middleware/auth');

// GET /api/orders – register first so route is always found (Order List)
app.get('/api/orders', couponsVerify, async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT o.id, o.order_id AS order_id, COALESCE(u.candidate_name, '') AS candidate_name, c.course_name,
       (SELECT ct.training_title FROM trng_course_training_tbl ct WHERE ct.course_id = o.course_id ORDER BY ct.training_start_date DESC, ct.course_training_id LIMIT 1) AS training_title,
       (SELECT ct.training_start_date FROM trng_course_training_tbl ct WHERE ct.course_id = o.course_id ORDER BY ct.training_start_date DESC, ct.course_training_id LIMIT 1) AS training_date,
       o.amount AS order_amount, COALESCE(o.currency, '') AS currency, o.order_date AS order_date,
       CASE WHEN COALESCE(o.payment_status, 0) = 1 THEN 'Success' ELSE 'Pending' END AS status
       FROM trng_order_info_tbl o
       LEFT JOIN trng_users u ON u.id = o.user_id
       LEFT JOIN trng_course_tbl c ON c.course_id = o.course_id
       ORDER BY o.order_date DESC, o.id DESC`
    );
    const data = (rows || []).map((r) => ({
      id: r.id,
      order_id: r.order_id != null ? String(r.order_id) : '',
      candidate_name: (r.candidate_name || '').trim() || '—',
      course_name: (r.course_name || '').trim() || '—',
      training_title: (r.training_title || '').trim() || (r.course_name || '—'),
      training_date: r.training_date ? (r.training_date instanceof Date ? r.training_date.toISOString().slice(0, 10) : String(r.training_date).slice(0, 10)) : '',
      order_amount: r.order_amount != null ? String(r.order_amount) : '',
      currency: (r.currency || '').trim() || '',
      order_date: r.order_date ? (r.order_date instanceof Date ? r.order_date.toISOString().slice(0, 10) : String(r.order_date).slice(0, 10)) : '',
      status: (r.status || 'Pending').trim(),
    }));
    return res.json({ success: true, data });
  } catch (err) {
    if (err.code === 'ER_NO_SUCH_TABLE' || err.code === 'ER_BAD_FIELD_ERROR') {
      try {
        const [rows] = await pool.execute(
          `SELECT o.id, o.order_id AS order_id, COALESCE(u.candidate_name, '') AS candidate_name, c.course_name,
           o.amount AS order_amount, COALESCE(o.currency, '') AS currency, o.order_date AS order_date,
           CASE WHEN COALESCE(o.payment_status, 0) = 1 THEN 'Success' ELSE 'Pending' END AS status
           FROM trng_order_info_tbl o
           LEFT JOIN trng_users u ON u.id = o.user_id
           LEFT JOIN trng_course_tbl c ON c.course_id = o.course_id
           ORDER BY o.order_date DESC, o.id DESC`
        );
        const data = (rows || []).map((r) => ({
          id: r.id,
          order_id: r.order_id != null ? String(r.order_id) : '',
          candidate_name: (r.candidate_name || '').trim() || '—',
          course_name: (r.course_name || '').trim() || '—',
          training_title: (r.course_name || '').trim() || '—',
          training_date: '',
          order_amount: r.order_amount != null ? String(r.order_amount) : '',
          currency: (r.currency || '').trim() || '',
          order_date: r.order_date ? (r.order_date instanceof Date ? r.order_date.toISOString().slice(0, 10) : String(r.order_date).slice(0, 10)) : '',
          status: (r.status || 'Pending').trim(),
        }));
        return res.json({ success: true, data });
      } catch (e2) {
        return res.json({ success: true, data: [] });
      }
    }
    console.error('Orders API error:', err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/pages – register before data router so it is always found
app.get('/api/pages', couponsVerify, async (req, res) => {
  try {
    let rows = [];
    try {
      [rows] = await pool.execute('SELECT page_id AS id, page_title AS title FROM trng_pages ORDER BY page_id');
    } catch (e) {
      if (e.code === 'ER_BAD_FIELD_ERROR') {
        [rows] = await pool.execute('SELECT page_id AS id, title FROM trng_pages ORDER BY page_id');
      } else if (e.code === 'ER_NO_SUCH_TABLE') {
        return res.json({ success: true, data: [] });
      } else {
        throw e;
      }
    }
    const data = (rows || []).map((r) => ({ id: r.id, title: (r.title || '').trim() || 'Untitled' }));
    return res.json({ success: true, data });
  } catch (err) {
    if (err.code === 'ER_NO_SUCH_TABLE') return res.json({ success: true, data: [] });
    console.error('Pages API error:', err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/pages/:id – single page for edit form
app.get('/api/pages/:id', couponsVerify, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!id) return res.status(400).json({ success: false, message: 'Invalid page ID' });
  try {
    let row = null;
    try {
      const [rows] = await pool.execute('SELECT page_id AS id, page_title AS title FROM trng_pages WHERE page_id = ?', [id]);
      row = rows && rows[0] ? rows[0] : null;
    } catch (e) {
      if (e.code === 'ER_BAD_FIELD_ERROR') {
        const [rows] = await pool.execute('SELECT page_id AS id, title FROM trng_pages WHERE page_id = ?', [id]);
        row = rows && rows[0] ? rows[0] : null;
      } else if (e.code !== 'ER_NO_SUCH_TABLE') throw e;
    }
    if (!row) return res.status(404).json({ success: false, message: 'Page not found' });
    return res.json({ success: true, data: { id: row.id, title: (row.title || '').trim() || 'Untitled' } });
  } catch (err) {
    console.error('Pages API get one error:', err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/pages/:id – update page
app.put('/api/pages/:id', couponsVerify, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!id) return res.status(400).json({ success: false, message: 'Invalid page ID' });
  const { title } = req.body || {};
  try {
    try {
      await pool.execute('UPDATE trng_pages SET page_title = ? WHERE page_id = ?', [title != null ? String(title).trim() : '', id]);
    } catch (e) {
      if (e.code === 'ER_BAD_FIELD_ERROR') {
        await pool.execute('UPDATE trng_pages SET title = ? WHERE page_id = ?', [title != null ? String(title).trim() : '', id]);
      } else throw e;
    }
    return res.json({ success: true, message: 'Page updated' });
  } catch (err) {
    if (err.code === 'ER_NO_SUCH_TABLE') return res.status(404).json({ success: false, message: 'Page table not found' });
    console.error('Pages API update error:', err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
});

app.use('/api', dataRoutes);

// GET /api/coupons – also registered here so route is always found (data router may not mount in some setups)
app.get('/api/coupons', couponsVerify, async (req, res) => {
  try {
    let rows = [];
    try {
      const [raw] = await pool.execute('SELECT * FROM trng_discount_codes_tbl ORDER BY discount_codes_id ASC');
      const map = (r) => ({
        id: r.discount_codes_id ?? r.id,
        title: r.discount_title ?? r.coupon_title ?? r.coupon_name ?? r.title ?? '',
        discount_code: String(r.discount_code ?? r.discount_codes ?? r.coupon_code ?? r.code ?? '').trim() || '',
        discount_value: r.discount_value ?? r.discount_percentage ?? r.percentage ?? 0,
        valid_from: r.valid_from ?? r.valid_from_date,
        valid_till: r.valid_till ?? r.valid_till_date ?? r.valid_until ?? r.valid_to
      });
      rows = (raw || []).map(map);
    } catch (e1) {
      if (e1.code === 'ER_NO_SUCH_TABLE' || e1.code === 'ER_BAD_FIELD_ERROR') {
        try {
          const [raw] = await pool.execute(
            'SELECT id, coupon_name, coupon_code, discount_value, valid_from, valid_until FROM trng_coupons ORDER BY id ASC'
          );
          rows = (raw || []).map((r) => ({
            id: r.id,
            title: r.coupon_name ?? '',
            discount_code: String(r.coupon_code ?? r.discount_code ?? r.code ?? '').trim() || '',
            discount_value: Number(r.discount_value) || 0,
            valid_from: r.valid_from,
            valid_till: r.valid_until
          }));
        } catch (e2) {
          if (e2.code === 'ER_NO_SUCH_TABLE') return res.json({ success: true, data: [] });
          throw e2;
        }
      } else throw e1;
    }
    return res.json({ success: true, data: rows });
  } catch (err) {
    console.error('Coupons API error:', err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/coupons/:id – update coupon
app.put('/api/coupons/:id', couponsVerify, async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!id) return res.status(400).json({ success: false, message: 'Invalid coupon ID' });
  const { discount_code, title, discount_value, valid_from, valid_till } = req.body || {};
  try {
    await pool.execute(
      `UPDATE trng_discount_codes_tbl SET discount_code = ?, discount_title = ?, discount_value = ?, valid_from = ?, valid_till = ? WHERE discount_codes_id = ?`,
      [
        discount_code != null ? String(discount_code).trim() : '',
        title != null ? String(title).trim() : '',
        discount_value != null ? String(discount_value).trim() : '',
        valid_from && String(valid_from).trim() ? String(valid_from).trim() : null,
        valid_till && String(valid_till).trim() ? String(valid_till).trim() : null,
        id
      ]
    );
    return res.json({ success: true, message: 'Coupon updated' });
  } catch (err) {
    if (err.code === 'ER_NO_SUCH_TABLE') return res.status(404).json({ success: false, message: 'Coupons table not found' });
    console.error('Coupons update error:', err.message);
    return res.status(500).json({ success: false, message: err.message });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'SFT LMS Backend is running',
    timestamp: new Date().toISOString()
  });
});

// DB status for admin (used by Admin Panel → Database administration)
const { verifyToken, isAdmin } = require('./middleware/auth');
app.get('/api/health/db', verifyToken, isAdmin, async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({
      success: true,
      connected: true,
      database: dbConfig.database,
      host: dbConfig.host,
      port: dbConfig.port,
      message: 'Database connected (AWS RDS or local)'
    });
  } catch (err) {
    res.status(500).json({
      success: true,
      connected: false,
      message: err.message || 'Database connection failed'
    });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'SFT LMS Backend API',
    version: '1.0.0',
    endpoints: {
      auth: {
        login: 'POST /api/auth/login',
        register: 'POST /api/auth/register',
        logout: 'POST /api/auth/logout',
        me: 'GET /api/auth/me'
      },
      users: {
        list: 'GET /api/users',
        get: 'GET /api/users/:id',
        create: 'POST /api/users',
        update: 'PUT /api/users/:id',
        delete: 'DELETE /api/users/:id',
        stats: 'GET /api/users/stats/overview'
      }
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Start server
const startServer = async () => {
  console.log('\n🚀 Starting SFT LMS Backend Server...\n');

  // Bind HTTP first so the API is reachable even if MySQL is slow or down.
  // (Previously we awaited testConnection() before listen(), so a hanging DB
  // blocked the server from ever starting — frontend showed "Cannot reach server".)
  const server = app.listen(PORT, async () => {
    console.log(`\n✅ Server running on http://localhost:${PORT}`);
    console.log('\n📡 API Endpoints:');
    console.log('   POST /api/auth/login     - User login');
    console.log('   POST /api/auth/register  - User registration');
    console.log('   GET  /api/users          - List all users (admin)');
    console.log('   POST /api/users          - Create user (admin)');
    console.log('   PUT  /api/users/:id      - Update user (admin)');
    console.log('   DELETE /api/users/:id    - Delete user (admin)');

    const dbConnected = await testConnection();
    if (!dbConnected) {
      console.log('\n⚠️  Database not connected! Update backend/.env (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME).');
      console.log('   The server is running but login/data APIs will fail until MySQL is configured.\n');
    }
    console.log('\n');
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`\n❌ Port ${PORT} is already in use. Try a different port.`);
      console.log(`   Set PORT environment variable or update server.js\n`);
    } else {
      console.error('Server error:', err);
    }
    process.exit(1);
  });
};

startServer();
