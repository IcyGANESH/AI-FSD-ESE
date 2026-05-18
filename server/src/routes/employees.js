const express = require('express');
const router = express.Router();
const empCtrl = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, empCtrl.createEmployee);
router.get('/', protect, empCtrl.getEmployees);
router.get('/search', protect, empCtrl.searchEmployees);
router.get('/:id', protect, empCtrl.getEmployee);
router.put('/:id', protect, empCtrl.updateEmployee);
router.delete('/:id', protect, empCtrl.deleteEmployee);

module.exports = router;
