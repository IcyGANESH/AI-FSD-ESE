const express = require('express');
const router = express.Router();
const aiCtrl = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/recommend', protect, aiCtrl.recommend);

module.exports = router;
