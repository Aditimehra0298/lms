/**
 * Authentication Routes
 * Compatible with existing PHP/MySQL system
 * Uses SHA1 password hashing (same as PHP)
 */

const express = require('express');
const crypto = require('crypto');
const { pool } = require('../config/db');
const { generateToken, verifyToken } = require('../middleware/auth');

const router = express.Router();

/**
 * SHA1 Hash function (Compatible with PHP's sha1())
 */
const sha1Hash = (password) => {
  return crypto.createHash('sha1').update(password).digest('hex');
};

/**
 * POST /api/auth/login
 * Login with email/mobile and password
 */
router.post('/login', async (req, res) => {
  try {
    let { emailOrMobile, password } = req.body;
    if (typeof emailOrMobile === 'string') emailOrMobile = emailOrMobile.trim();
    if (typeof password === 'string') password = password.trim();

    // Validate input
    if (!emailOrMobile || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email/Mobile and password are required'
      });
    }

    // Hash password with SHA1 (same as PHP)
    const hashedPassword = sha1Hash(password);

    // Query database - check email OR mobile; allow admin (role_id=1) even if status=0
    const [rows] = await pool.execute(
      `SELECT * FROM trng_users 
       WHERE (LOWER(TRIM(COALESCE(email,''))) = LOWER(?) OR TRIM(COALESCE(mobile,'')) = ?) 
       AND password = ? 
       AND (status = 1 OR role_id = 1)`,
      [emailOrMobile, emailOrMobile, hashedPassword]
    );

    if (!rows || rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email/mobile or password'
      });
    }

    const row = rows[0];
    const userId = row.id != null ? row.id : row.ID;

    // Update login status in database
    await pool.execute(
      `UPDATE trng_users SET is_logged = 1, is_logged_datetime = NOW() WHERE id = ?`,
      [userId]
    );

    // Plain object for token and response (mysql2 RowDataPacket can cause issues)
    const user = {
      id: userId,
      email: row.email != null ? row.email : row.Email,
      role_id: row.role_id != null ? row.role_id : row.role_Id,
      candidate_name: row.candidate_name != null ? row.candidate_name : row.candidate_Name,
      mobile: row.mobile,
      date_of_birth: row.date_of_birth,
      status: row.status,
      image: row.image
    };

    const token = generateToken(user);

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user,
        token
      }
    });

  } catch (error) {
    console.error('Login error:', error.message || error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error during login'
    });
  }
});

/**
 * POST /api/auth/register
 * Register new user
 */
router.post('/register', async (req, res) => {
  try {
    const {
      candidate_name,
      candidate_type,
      company_referrer_code,
      user_referrer_code,
      mobile,
      email,
      password,
      date_of_birth,
      industry,
      designation,
      experience,
      country
    } = req.body;

    // Validate required fields
    if (!candidate_name || !mobile || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, mobile, email, and password are required'
      });
    }

    // Validate referrer code only for Organization type
    if (candidate_type === 'Organization' && !company_referrer_code && !user_referrer_code) {
      return res.status(400).json({
        success: false,
        message: 'Referrer code is required for Organization'
      });
    }

    // Check if email already exists
    const [existingEmail] = await pool.execute(
      'SELECT id FROM trng_users WHERE email = ?',
      [email]
    );

    if (existingEmail.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }

    // Check if mobile already exists
    const [existingMobile] = await pool.execute(
      'SELECT id FROM trng_users WHERE mobile = ?',
      [mobile]
    );

    if (existingMobile.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Mobile number already exists'
      });
    }

    // Hash password with SHA1
    const hashedPassword = sha1Hash(password);

    // Insert new user
    const [result] = await pool.execute(
      `INSERT INTO trng_users 
       (candidate_name, candidate_type, company_referrer_code, user_referrer_code, 
        mobile, email, password, role_id, date_of_birth, 
        industry, designation, experience, country, date_added, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 2, ?, ?, ?, ?, ?, CURDATE(), 1)`,
      [
        candidate_name, 
        candidate_type || null,
        company_referrer_code || user_referrer_code || null,
        user_referrer_code || company_referrer_code || null,
        mobile, 
        email, 
        hashedPassword, 
        date_of_birth || null,
        industry || null, 
        designation || null, 
        experience || null, 
        country || null
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: {
        id: result.insertId,
        candidate_name,
        email,
        mobile
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
});

/**
 * POST /api/auth/logout
 * Logout user
 */
router.post('/logout', verifyToken, async (req, res) => {
  try {
    // Update login status
    await pool.execute(
      'UPDATE trng_users SET is_logged = 0 WHERE id = ?',
      [req.user.id]
    );

    res.json({
      success: true,
      message: 'Logout successful'
    });

  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during logout'
    });
  }
});

/**
 * GET /api/auth/me
 * Get current logged in user
 */
router.get('/me', verifyToken, async (req, res) => {
  try {
    const [rows] = await pool.execute(
      'SELECT * FROM trng_users WHERE id = ?',
      [req.user.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const user = rows[0];
    delete user.password;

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
 * PATCH /api/auth/profile
 * Update current user's profile (name, email, mobile, biography)
 */
router.patch('/profile', verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { candidate_name, email, mobile, biography } = req.body;

    const updates = [];
    const values = [];
    if (candidate_name !== undefined) { updates.push('candidate_name = ?'); values.push(candidate_name); }
    if (email !== undefined) { updates.push('email = ?'); values.push(email); }
    if (mobile !== undefined) { updates.push('mobile = ?'); values.push(mobile); }
    if (biography !== undefined) { updates.push('biography = ?'); values.push(biography); }

    if (updates.length === 0) {
      return res.status(400).json({ success: false, message: 'No fields to update' });
    }

    values.push(userId);
    await pool.execute(
      `UPDATE trng_users SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    const [rows] = await pool.execute('SELECT id, candidate_name, email, mobile, biography, role_id, date_added FROM trng_users WHERE id = ?', [userId]);
    const user = rows[0];
    res.json({ success: true, data: user, message: 'Profile updated' });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
