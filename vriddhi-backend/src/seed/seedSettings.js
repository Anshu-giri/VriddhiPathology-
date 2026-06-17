require('dotenv').config({ path: require('path').join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const Settings = require('../models/Settings');
const Notification = require('../models/Notification');

const seedSettings = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/vriddhi';
    await mongoose.connect(uri);
    console.log(`✅ Connected to MongoDB: ${uri.includes('srv') ? 'Atlas' : 'Local'}`);

    // Seed default settings if not exists
    const existingSettings = await Settings.findOne();
    if (!existingSettings) {
      await Settings.create({});
      console.log('✅ Default settings created');
    } else {
      console.log('ℹ️  Settings already exist, skipping');
    }

    // Seed admin user if not exists
    const existingAdmin = await Admin.findOne({ username: 'admin' });
    if (!existingAdmin) {
      const hash = await bcrypt.hash('vriddhi@admin123', 12);
      await Admin.create({ username: 'admin', passwordHash: hash, mustChangePassword: true });
      console.log('✅ Admin user created (username: admin, password: vriddhi@admin123)');
    } else {
      console.log('ℹ️  Admin user already exists, skipping');
    }

    // Seed welcome notification
    const existingNotif = await Notification.findOne();
    if (!existingNotif) {
      await Notification.create({
        title: '🎉 30% OFF on All Tests!',
        description: 'Limited time offer. Book now and save big on all blood tests. Senior citizens get an extra 10% off.',
        discountPercent: 30,
        validityDate: new Date('2026-12-31'),
        isActive: true,
      });
      console.log('✅ Welcome notification created');
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

seedSettings();
