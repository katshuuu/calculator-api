const express = require('express');
const router = express.Router();
const calculatorController = require('../controllers/calculatorController');

// GET /api/calculate - через query parameters
router.get('/calculate', calculatorController.calculate);

// POST /api/calculate - через body
router.post('/calculate', calculatorController.calculatePost);

// GET /api/history
router.get('/history', calculatorController.getHistory);

// GET /api/operations
router.get('/operations', calculatorController.getOperations);

// GET /api/health - для проверки работы API
router.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        timestamp: new Date().toISOString(),
        service: 'Calculator API'
    });
});

module.exports = router;