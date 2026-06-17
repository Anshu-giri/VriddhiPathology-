const Settings = require('../models/Settings');
const Notification = require('../models/Notification');

// GET /api/offers
const getOffers = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) settings = await Settings.create({});
    const notifications = await Notification.find({ isActive: true }).sort({ createdAt: -1 });
    res.json({ success: true, data: { settings, notifications } });
  } catch (err) { next(err); }
};

// PUT /api/offers (admin)
const updateOffers = async (req, res, next) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) settings = new Settings();
    Object.assign(settings, req.body);
    await settings.save();
    res.json({ success: true, data: settings });
  } catch (err) { next(err); }
};

// POST /api/offers/notifications (admin)
const createNotification = async (req, res, next) => {
  try {
    const notif = await Notification.create(req.body);
    res.status(201).json({ success: true, data: notif });
  } catch (err) { next(err); }
};

// DELETE /api/offers/notifications/:id (admin)
const deleteNotification = async (req, res, next) => {
  try {
    await Notification.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Notification deleted' });
  } catch (err) { next(err); }
};

// GET /api/notifications (public polling)
const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ isActive: true }).sort({ createdAt: -1 }).limit(5);
    res.json({ success: true, data: notifications });
  } catch (err) { next(err); }
};

module.exports = { getOffers, updateOffers, createNotification, deleteNotification, getNotifications };
