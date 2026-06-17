const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getPackages, getPackageById, createPackage, updatePackage, deletePackage, getAllPackagesAdmin } = require('../controllers/packageController');

router.get('/', getPackages);
router.get('/admin/all', auth, getAllPackagesAdmin);
router.get('/:id', getPackageById);
router.post('/', auth, createPackage);
router.put('/:id', auth, updatePackage);
router.delete('/:id', auth, deletePackage);

module.exports = router;
