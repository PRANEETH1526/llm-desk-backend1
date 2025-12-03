const express = require('express');
const router = express.Router();

// API info endpoint
router.get('/', (req, res) => {
  res.json({
    message: 'LLM Desk API',
    version: '1.0.0',
    endpoints: [
      { method: 'GET', path: '/api', description: 'API information' },
      { method: 'GET', path: '/health', description: 'Health check' }
    ]
  });
});

module.exports = router;
