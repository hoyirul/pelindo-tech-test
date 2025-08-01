const jwt = require('jsonwebtoken');
const { errorResponse } = require('../utils/response');
require('dotenv').config();

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return errorResponse(res, 'Unauthorized. Token not provided.', 401);
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return errorResponse(res, 'Forbidden. Invalid or expired token.', 403, err);
    }
    req.user = user;
    next();
  });
}

module.exports = authenticateToken;