require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const app = require('./app');

const PORT = process.env.PORT || 5000;

const ensureAdminExists = async () => {
  try {
    const Admin = require('./src/models/Admin');
    const Settings = require('./src/models/Settings');
    const existing = await Admin.findOne({ username: 'admin' });
    if (!existing) {
      const hash = await bcrypt.hash('vriddhi@admin123', 12);
      await Admin.create({ username: 'admin', passwordHash: hash, mustChangePassword: true });
      console.log('✅ Default admin created (change password immediately!)');
    }
    const settings = await Settings.findOne();
    if (!settings) await Settings.create({});
  } catch (err) {
    console.error('Admin init error:', err.message);
  }
};

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/vriddhi';
  try {
    await mongoose.connect(uri);
    console.log(`✅ Connected to MongoDB: ${uri.includes('srv') ? 'Atlas' : 'Local'}`);
    await ensureAdminExists();
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    if (uri !== 'mongodb://127.0.0.1:27017/vriddhi') {
      console.log('ℹ️ Attempting local fallback: mongodb://127.0.0.1:27017/vriddhi');
      try {
        await mongoose.connect('mongodb://127.0.0.1:27017/vriddhi');
        console.log('✅ Connected to local MongoDB');
        await ensureAdminExists();
        app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
      } catch (localErr) {
        console.error('❌ Local MongoDB connection also failed:', localErr.message);
        process.exit(1);
      }
    } else {
      process.exit(1);
    }
  }
};

connectDB();

