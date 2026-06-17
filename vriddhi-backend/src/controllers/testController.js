const Test = require('../models/Test');
const Settings = require('../models/Settings');

// GET /api/tests
const getTests = async (req, res, next) => {
  try {
    const { search, category, featured, page = 1, limit = 24 } = req.query;
    const filter = { isActive: true };

    if (search) {
      filter.$or = [
        { testName: { $regex: search, $options: 'i' } },
        { testCode: { $regex: search, $options: 'i' } },
      ];
    }
    if (category && category !== 'All') filter.category = category;
    if (featured === 'true') filter.isFeatured = true;

    const total = await Test.countDocuments(filter);
    const tests = await Test.find(filter)
      .sort({ testName: 1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    // Get global discount to compute offer prices
    const settings = await Settings.findOne();
    const discountPercent = settings ? settings.globalDiscountPercent : 30;

    const testsWithPrice = tests.map((t) => {
      const obj = t.toObject();
      obj.computedOfferPrice = obj.offerPrice !== null && obj.offerPrice !== undefined
        ? obj.offerPrice
        : Math.round(obj.mrp * (1 - discountPercent / 100));
      obj.discountPercent = discountPercent;
      return obj;
    });

    res.json({ success: true, total, page: Number(page), limit: Number(limit), data: testsWithPrice });
  } catch (err) {
    next(err);
  }
};

// GET /api/tests/:id
const getTestById = async (req, res, next) => {
  try {
    const test = await Test.findById(req.params.id);
    if (!test) return res.status(404).json({ success: false, message: 'Test not found' });
    res.json({ success: true, data: test });
  } catch (err) {
    next(err);
  }
};

// POST /api/tests (Admin)
const createTest = async (req, res, next) => {
  try {
    const test = await Test.create(req.body);
    res.status(201).json({ success: true, data: test });
  } catch (err) {
    next(err);
  }
};

// PUT /api/tests/:id (Admin)
const updateTest = async (req, res, next) => {
  try {
    const test = await Test.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!test) return res.status(404).json({ success: false, message: 'Test not found' });
    res.json({ success: true, data: test });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tests/:id (Admin)
const deleteTest = async (req, res, next) => {
  try {
    const test = await Test.findByIdAndDelete(req.params.id);
    if (!test) return res.status(404).json({ success: false, message: 'Test not found' });
    res.json({ success: true, message: 'Test deleted' });
  } catch (err) {
    next(err);
  }
};

// GET /api/tests/admin/all (Admin — includes inactive)
const getAllTestsAdmin = async (req, res, next) => {
  try {
    const { search, category, page = 1, limit = 50 } = req.query;
    const filter = {};
    if (search) {
      filter.$or = [
        { testName: { $regex: search, $options: 'i' } },
        { testCode: { $regex: search, $options: 'i' } },
      ];
    }
    if (category && category !== 'All') filter.category = category;

    const total = await Test.countDocuments(filter);
    const tests = await Test.find(filter)
      .sort({ category: 1, testName: 1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ success: true, total, data: tests });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTests, getTestById, createTest, updateTest, deleteTest, getAllTestsAdmin };
