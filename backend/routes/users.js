/**
 * Users CRUD Routes
 * Admin panel API for managing users
 * Compatible with trng_users table
 */

const express = require('express');
const crypto = require('crypto');
const mysql = require('mysql2/promise');
const { pool, dbConfig } = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

// SHA1 Hash function
const sha1Hash = (password) => {
  return crypto.createHash('sha1').update(password).digest('hex');
};

// Role names mapping (same as PHP)
const roleNames = {
  1: 'Admin',
  2: 'Student',
  3: 'Trainer',
  4: 'Marketing Executive',
  5: 'Franchise',
  7: 'User',
  8: 'Channel Partner',
  9: 'Corporate User'
};

/**
 * GET /api/users
 * Get all users (Admin only). Uses cursor-based fetch when limit is high so all rows are returned (e.g. 581).
 * Small chunk size so we get past server row limits (e.g. 50 or 550 per query).
 */
const CHUNK_SIZE = 25;

function buildUsersWhereAndParams(search, role_id, status) {
  let where = ' WHERE 1=1';
  const params = [];
  if (search) {
    const searchTerm = `%${search}%`;
    where += ' AND (candidate_name LIKE ? OR email LIKE ? OR mobile LIKE ?)';
    params.push(searchTerm, searchTerm, searchTerm);
  }
  if (role_id) {
    where += ' AND role_id = ?';
    params.push(role_id);
  }
  if (status !== undefined && status !== '') {
    where += ' AND status = ?';
    params.push(status);
  }
  return { where, params };
}

router.get('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 50, search = '', role_id, status } = req.query;
    const limitNum = Math.min(parseInt(limit, 10) || 50, 10000);
    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const offset = (pageNum - 1) * limitNum;

    const { where, params } = buildUsersWhereAndParams(search, role_id, status);
    const countQuery = `SELECT COUNT(*) as total FROM trng_users${where}`;
    const [countResult] = await pool.execute(countQuery, params);
    const total = countResult[0].total;

    // When requesting a large limit (e.g. 2000), use cursor-based fetch to bypass server row limits
    const useCursorFetch = limitNum >= 500;
    let rows = [];

    if (useCursorFetch && pageNum === 1) {
      const conn = await pool.getConnection();
      try {
        try { await conn.query("SET SESSION sql_select_limit = 999999"); } catch (_) { /* ignore */ }
        let lastId = null;
        let collected = 0;
        const need = limitNum;
        while (collected < need) {
          const chunkLimit = Math.min(CHUNK_SIZE, need - collected);
          let sql;
          const runParams = [...params];
          if (lastId == null) {
            sql = `SELECT * FROM trng_users${where} ORDER BY id DESC LIMIT ${chunkLimit}`;
          } else {
            sql = `SELECT * FROM trng_users${where} AND id < ${Number(lastId)} ORDER BY id DESC LIMIT ${chunkLimit}`;
          }
          const [chunk] = await conn.query(sql, runParams);
          if (chunk.length === 0) break;
          rows = rows.concat(chunk);
          collected += chunk.length;
          lastId = chunk[chunk.length - 1].id;
        }
      } finally {
        conn.release();
      }
      // Second pass: use a new connection to fetch remaining rows until we have all (handles 581+ etc.)
      while (rows.length > 0 && rows.length < total) {
        const minId = Math.min(...rows.map(r => r.id));
        const remaining = total - rows.length;
        const tailLimit = Math.min(remaining + 100, 2000);
        const tailSql = `SELECT * FROM trng_users${where} AND id < ${Number(minId)} ORDER BY id DESC LIMIT ${tailLimit}`;
        let tailConn;
        try {
          tailConn = await mysql.createConnection({
            host: dbConfig.host,
            port: dbConfig.port,
            user: dbConfig.user,
            password: dbConfig.password,
            database: dbConfig.database
          });
          const [tailRows] = await tailConn.execute(tailSql, params);
          if (!tailRows || tailRows.length === 0) break;
          rows = rows.concat(tailRows);
          rows.sort((a, b) => (b.id - a.id));
        } catch (tailErr) {
          console.error('Users tail fetch error:', tailErr.message);
          break;
        } finally {
          if (tailConn) await tailConn.end();
        }
      }
    } else {
      const safeOffset = Math.max(0, parseInt(offset, 10));
      const sql = `SELECT * FROM trng_users${where} ORDER BY id DESC LIMIT ${limitNum} OFFSET ${safeOffset}`;
      const [r] = await pool.query(sql, params);
      rows = r;
    }

    const users = rows.map(user => {
      const u = { ...user };
      delete u.password;
      u.role_name = roleNames[u.role_id] || 'User';
      return u;
    });

    res.json({
      success: true,
      data: {
        users,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total,
          totalPages: Math.ceil(total / limitNum)
        }
      }
    });

  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching users'
    });
  }
});

/**
 * GET /api/users/:id/courses
 * Get courses enrolled by this user.
 * Uses trng_enroll_candidate_tbl when present; falls back to trng_course_exam_answer_tbl
 * (e.g. when DB is from axgvfugpcw dump which has no enroll table).
 */
router.get('/:id/courses', verifyToken, async (req, res) => {
  const userId = req.params.id;
  try {
    const [rows] = await pool.execute(
      `SELECT e.course_id, c.course_name, e.enroll_date
       FROM trng_enroll_candidate_tbl e
       LEFT JOIN trng_course_tbl c ON c.course_id = e.course_id
       WHERE e.user_id = ?
       ORDER BY e.enroll_date DESC, e.enroll_id`,
      [userId]
    );
    return res.json({ success: true, data: rows || [] });
  } catch (err) {
    if (err.code !== 'ER_NO_SUCH_TABLE') {
      return res.status(500).json({ success: false, message: err.message });
    }
    try {
      const [rows] = await pool.execute(
        `SELECT course_id, MIN(created_date) AS enroll_date
         FROM trng_course_exam_answer_tbl
         WHERE user_id = ?
         GROUP BY course_id
         ORDER BY enroll_date DESC`,
        [userId]
      );
      const data = (rows || []).map((r) => ({
        course_id: r.course_id,
        course_name: null,
        enroll_date: r.enroll_date
      }));
      return res.json({ success: true, data });
    } catch (fallbackErr) {
      if (fallbackErr.code === 'ER_NO_SUCH_TABLE') return res.json({ success: true, data: [] });
      return res.status(500).json({ success: false, message: fallbackErr.message });
    }
  }
});

/**
 * GET /api/users/:id
 * Get single user by ID
 */
router.get('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.execute(
      'SELECT * FROM trng_users WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const user = rows[0];
    delete user.password;
    user.role_name = roleNames[user.role_id] || 'User';

    res.json({
      success: true,
      data: user
    });

  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

/**
 * POST /api/users
 * Create new user (Admin only)
 */
router.post('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const {
      candidate_name,
      candidate_type,
      company_referrer_code,
      company_id,
      asso_company,
      mobile,
      email,
      biography,
      password,
      role_id = 2,
      date_of_birth,
      industry,
      designation,
      experience,
      country,
      status = 1
    } = req.body;

    // Validate required fields
    if (!candidate_name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and password are required'
      });
    }

    // Check if email exists
    const [existing] = await pool.execute(
      'SELECT id FROM trng_users WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }

    // Hash password
    const hashedPassword = sha1Hash(password);

    // Insert user
    const [result] = await pool.execute(
      `INSERT INTO trng_users 
       (candidate_name, candidate_type, company_referrer_code, company_id, asso_company,
        mobile, email, biography, password, role_id, date_of_birth, industry, 
        designation, experience, country, date_added, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURDATE(), ?)`,
      [candidate_name, candidate_type || null, company_referrer_code || null,
       company_id || null, asso_company || null, mobile || null, email,
       biography || null, hashedPassword, role_id, date_of_birth || null,
       industry || null, designation || null, experience || null,
       country || null, status]
    );

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: {
        id: result.insertId,
        candidate_name,
        email,
        role_id
      }
    });

  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error creating user'
    });
  }
});

/**
 * PUT /api/users/:id
 * Update user (Admin only)
 */
router.put('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const {
      candidate_name,
      candidate_type,
      company_referrer_code,
      company_id,
      asso_company,
      mobile,
      email,
      biography,
      password,
      role_id,
      date_of_birth,
      industry,
      designation,
      experience,
      country,
      status
    } = req.body;

    // Check if user exists
    const [existing] = await pool.execute(
      'SELECT id FROM trng_users WHERE id = ?',
      [id]
    );

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Build update query dynamically
    const updates = [];
    const params = [];

    if (candidate_name !== undefined) { updates.push('candidate_name = ?'); params.push(candidate_name); }
    if (candidate_type !== undefined) { updates.push('candidate_type = ?'); params.push(candidate_type); }
    if (company_referrer_code !== undefined) { updates.push('company_referrer_code = ?'); params.push(company_referrer_code); }
    if (company_id !== undefined) { updates.push('company_id = ?'); params.push(company_id); }
    if (asso_company !== undefined) { updates.push('asso_company = ?'); params.push(asso_company); }
    if (mobile !== undefined) { updates.push('mobile = ?'); params.push(mobile); }
    if (email !== undefined) { updates.push('email = ?'); params.push(email); }
    if (biography !== undefined) { updates.push('biography = ?'); params.push(biography); }
    if (password) { updates.push('password = ?'); params.push(sha1Hash(password)); }
    if (role_id !== undefined) { updates.push('role_id = ?'); params.push(role_id); }
    if (date_of_birth !== undefined) { updates.push('date_of_birth = ?'); params.push(date_of_birth); }
    if (industry !== undefined) { updates.push('industry = ?'); params.push(industry); }
    if (designation !== undefined) { updates.push('designation = ?'); params.push(designation); }
    if (experience !== undefined) { updates.push('experience = ?'); params.push(experience); }
    if (country !== undefined) { updates.push('country = ?'); params.push(country); }
    if (status !== undefined) { updates.push('status = ?'); params.push(status); }
    if (req.body.is_logged !== undefined) { updates.push('is_logged = ?'); params.push(req.body.is_logged ? 1 : 0); }

    if (updates.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update'
      });
    }

    params.push(id);
    await pool.execute(
      `UPDATE trng_users SET ${updates.join(', ')} WHERE id = ?`,
      params
    );

    res.json({
      success: true,
      message: 'User updated successfully'
    });

  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating user'
    });
  }
});

/**
 * DELETE /api/users/:id
 * Delete user (Admin only)
 */
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent deleting admin
    if (parseInt(id) === 1) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete main admin account'
      });
    }

    const [result] = await pool.execute(
      'DELETE FROM trng_users WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.json({
      success: true,
      message: 'User deleted successfully'
    });

  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting user'
    });
  }
});

/**
 * GET /api/users/stats/overview
 * Get user statistics (Admin only)
 */
router.get('/stats/overview', verifyToken, isAdmin, async (req, res) => {
  try {
    // Total users
    const [totalResult] = await pool.execute(
      'SELECT COUNT(*) as total FROM trng_users'
    );

    // Users by role
    const [roleStats] = await pool.execute(
      'SELECT role_id, COUNT(*) as count FROM trng_users GROUP BY role_id'
    );

    // Active users
    const [activeResult] = await pool.execute(
      'SELECT COUNT(*) as active FROM trng_users WHERE status = 1'
    );

    // Recent registrations (last 30 days)
    const [recentResult] = await pool.execute(
      `SELECT COUNT(*) as recent FROM trng_users 
       WHERE date_added >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)`
    );

    res.json({
      success: true,
      data: {
        totalUsers: totalResult[0].total,
        activeUsers: activeResult[0].active,
        recentRegistrations: recentResult[0].recent,
        usersByRole: roleStats.map(r => ({
          role_id: r.role_id,
          role_name: roleNames[r.role_id] || 'User',
          count: r.count
        }))
      }
    });

  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching stats'
    });
  }
});

module.exports = router;
