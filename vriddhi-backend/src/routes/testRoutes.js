const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getTests, getTestById, createTest, updateTest, deleteTest, getAllTestsAdmin } = require('../controllers/testController');

router.get('/', getTests);
router.get('/admin/all', auth, getAllTestsAdmin);
router.get('/:id', getTestById);
router.post('/', auth, createTest);
router.put('/:id', auth, updateTest);
router.delete('/:id', auth, deleteTest);

module.exports = router;
