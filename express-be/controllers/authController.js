const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { successResponse, errorResponse } = require('../utils/response');

exports.register = (req, res) => {
  const { email, password } = req.body;
  const hashedPassword = bcrypt.hashSync(password, 8);

  db.query(
    'INSERT INTO users (email, password, role) VALUES (?, ?, ?)',
    [email, hashedPassword, 'user'],
    (err, result) => {
      if (err) return errorResponse(res, 'Registration failed', 500, err);
      return successResponse(res, 'User registered successfully', { userId: result.insertId }, 201);
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) return errorResponse(res, 'Database error', 500, err);
    if (results.length === 0) return errorResponse(res, 'User not found', 404);

    const user = results[0];
    if (!bcrypt.compareSync(password, user.password)) {
      return errorResponse(res, 'Invalid password', 401);
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '1d'
    });

    return successResponse(res, 'Login successful', {
      token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    });
  });
};

exports.logout = (req, res) => {
  // In a stateless JWT authentication system, logout is handled on the client side.
  // Here we can just send a success response.
  return successResponse(res, 'Logout successful');
};

exports.getCurrentUser = (req, res) => {
  const user = req.user; // From authenticateToken middleware
  return successResponse(res, 'Current user retrieved successfully', {
    id: user.id,
    email: user.email,
    role: user.role
  });
}