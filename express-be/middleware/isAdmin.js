const { errorResponse } = require('../utils/response');

function isAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return errorResponse(res, 'Forbidden. Admins only.', 403);
  }
  next();
}

module.exports = isAdmin;