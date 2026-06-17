const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { createBooking, getBookings, getBookingById, updateBookingStatus, deleteBooking, exportBookingsCSV } = require('../controllers/bookingController');

router.post('/', createBooking);
router.get('/export/csv', auth, exportBookingsCSV);
router.get('/', auth, getBookings);
router.get('/:id', auth, getBookingById);
router.put('/:id/status', auth, updateBookingStatus);
router.delete('/:id', auth, deleteBooking);

module.exports = router;
