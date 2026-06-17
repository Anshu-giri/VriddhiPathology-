const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getOffers, updateOffers, createNotification, deleteNotification, getNotifications } = require('../controllers/offerController');

router.get('/', getOffers);
router.put('/', auth, updateOffers);
router.post('/notifications', auth, createNotification);
router.delete('/notifications/:id', auth, deleteNotification);

module.exports = router;
