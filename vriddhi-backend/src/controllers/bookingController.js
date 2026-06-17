const Booking = require('../models/Booking');
const Settings = require('../models/Settings');
const generateBookingId = require('../utils/generateBookingId');
const generateWhatsAppLink = require('../utils/generateWhatsAppLink');
const { Parser } = require('json2csv');

// POST /api/bookings (public)
const createBooking = async (req, res, next) => {
  try {
    const settings = await Settings.findOne();
    const labPhone = settings ? settings.labPhone : '9026578856';

    const bookingId = await generateBookingId();
    const totalAmount = req.body.selectedTests.reduce((sum, t) => sum + t.offerPrice, 0);

    const bookingData = { ...req.body, bookingId, totalAmount, status: 'pending' };
    const booking = await Booking.create(bookingData);

    const whatsappLink = generateWhatsAppLink(booking, labPhone);
    booking.whatsappLink = whatsappLink;
    await booking.save();

    res.status(201).json({ success: true, data: booking, whatsappLink });
  } catch (err) { next(err); }
};

// GET /api/bookings (admin)
const getBookings = async (req, res, next) => {
  try {
    const { status, search, startDate, endDate, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { patientName: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { bookingId: { $regex: search, $options: 'i' } },
      ];
    }
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate + 'T23:59:59Z');
    }

    const total = await Booking.countDocuments(filter);
    const bookings = await Booking.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    // Stats
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const month = new Date(); month.setDate(1); month.setHours(0, 0, 0, 0);
    const todayCount = await Booking.countDocuments({ createdAt: { $gte: today } });
    const monthCount = await Booking.countDocuments({ createdAt: { $gte: month } });
    const pendingCount = await Booking.countDocuments({ status: 'pending' });

    res.json({ success: true, total, page: Number(page), limit: Number(limit), data: bookings, stats: { todayCount, monthCount, pendingCount } });
  } catch (err) { next(err); }
};

// GET /api/bookings/:id (admin)
const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, data: booking });
  } catch (err) { next(err); }
};

// PUT /api/bookings/:id/status (admin)
const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, data: booking });
  } catch (err) { next(err); }
};

// DELETE /api/bookings/:id (admin)
const deleteBooking = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });
    res.json({ success: true, message: 'Booking deleted' });
  } catch (err) { next(err); }
};

// GET /api/bookings/export/csv (admin)
const exportBookingsCSV = async (req, res, next) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    const data = bookings.map((b) => ({
      'Booking ID': b.bookingId,
      'Patient Name': b.patientName,
      Age: b.age,
      Gender: b.gender,
      Phone: b.phone,
      'Tests / Package': b.selectedTests.map((t) => t.testName).join('; '),
      'Total (₹)': b.totalAmount,
      Date: new Date(b.preferredDate).toLocaleDateString('en-IN'),
      Slot: b.preferredSlot,
      Address: b.address,
      Pincode: b.pincode,
      Status: b.status,
      'Booked At': new Date(b.createdAt).toLocaleString('en-IN'),
    }));
    const parser = new Parser();
    const csv = parser.parse(data);
    res.header('Content-Type', 'text/csv');
    res.attachment('vriddhi_bookings.csv');
    res.send(csv);
  } catch (err) { next(err); }
};

module.exports = { createBooking, getBookings, getBookingById, updateBookingStatus, deleteBooking, exportBookingsCSV };
