const express = require('express');
const { getDbStatus } = require('../config/db');
const { contactLimiter } = require('../middleware/rateLimiter');
const { getPortfolioData, getProjects } = require('../controllers/portfolioController');
const { submitContact } = require('../controllers/contactController');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    ok: true,
    service: 'prince-portfolio-backend',
    mongodb: getDbStatus() ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

router.get('/portfolio', getPortfolioData);
router.get('/projects', getProjects);
router.post('/contact', contactLimiter, submitContact);

module.exports = router;
