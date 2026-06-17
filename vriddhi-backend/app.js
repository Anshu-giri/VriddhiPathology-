require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const errorHandler = require('./src/middleware/errorHandler');
const { getNotifications } = require('./src/controllers/offerController');

const app = express();

// Security
app.use(helmet());

// CORS
const allowedOrigins = [
  process.env.FRONTEND_URL || 'http://localhost:5173',
  'https://vriddhilab.vercel.app',
];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) callback(null, true);
    else callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting for booking endpoint
const bookingLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,
  message: { success: false, message: 'Too many booking requests. Please try again later.' },
});

// Routes
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/tests', require('./src/routes/testRoutes'));
app.use('/api/packages', require('./src/routes/packageRoutes'));
app.use('/api/bookings', bookingLimiter, require('./src/routes/bookingRoutes'));
app.use('/api/offers', require('./src/routes/offerRoutes'));
app.get('/api/notifications', getNotifications);

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'OK', timestamp: new Date().toISOString() }));

app.use(errorHandler);

module.exports = app;
