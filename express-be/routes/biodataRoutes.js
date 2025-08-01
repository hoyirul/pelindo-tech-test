const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/authMiddleware');
const isAdmin = require('../middleware/isAdmin');
const {
  createBiodata,
  getBiodata,
  updateBiodata,
  deleteBiodata
} = require('../controllers/biodataController');

router.post('/', authenticateToken, createBiodata);
router.get('/', authenticateToken, getBiodata);
router.put('/:id', authenticateToken, updateBiodata);
router.delete('/:id', authenticateToken, isAdmin, deleteBiodata); // admin only

module.exports = router;
