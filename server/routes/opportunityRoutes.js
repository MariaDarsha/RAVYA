const express = require('express');
const router = express.Router();
const { getOpportunities, createOpportunity, deleteOpportunity, submitProduct } = require('../controllers/opportunityController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/', getOpportunities);
router.post('/', authMiddleware, adminMiddleware, createOpportunity);
router.post('/:id/submit', authMiddleware, submitProduct);
router.delete('/:id', authMiddleware, adminMiddleware, deleteOpportunity);

module.exports = router;
