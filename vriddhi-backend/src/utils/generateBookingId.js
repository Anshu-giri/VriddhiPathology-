const Booking = require('../models/Booking');

const generateBookingId = async () => {
  const year = new Date().getFullYear();
  const prefix = `VPL-${year}-`;
  
  // Find the last booking this year
  const lastBooking = await Booking.findOne(
    { bookingId: { $regex: `^${prefix}` } },
    { bookingId: 1 },
    { sort: { createdAt: -1 } }
  );

  let nextNumber = 1;
  if (lastBooking) {
    const lastNum = parseInt(lastBooking.bookingId.split('-')[2], 10);
    nextNumber = lastNum + 1;
  }

  return `${prefix}${String(nextNumber).padStart(4, '0')}`;
};

module.exports = generateBookingId;
