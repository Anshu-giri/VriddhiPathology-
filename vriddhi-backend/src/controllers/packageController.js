const Package = require('../models/Package');

const getPackages = async (req, res, next) => {
  try {
    const packages = await Package.find({ isActive: true }).sort({ sortOrder: 1 });
    res.json({ success: true, data: packages });
  } catch (err) { next(err); }
};

const getPackageById = async (req, res, next) => {
  try {
    const pkg = await Package.findById(req.params.id);
    if (!pkg) return res.status(404).json({ success: false, message: 'Package not found' });
    res.json({ success: true, data: pkg });
  } catch (err) { next(err); }
};

const createPackage = async (req, res, next) => {
  try {
    const pkg = await Package.create(req.body);
    res.status(201).json({ success: true, data: pkg });
  } catch (err) { next(err); }
};

const updatePackage = async (req, res, next) => {
  try {
    const pkg = await Package.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!pkg) return res.status(404).json({ success: false, message: 'Package not found' });
    res.json({ success: true, data: pkg });
  } catch (err) { next(err); }
};

const deletePackage = async (req, res, next) => {
  try {
    const pkg = await Package.findByIdAndDelete(req.params.id);
    if (!pkg) return res.status(404).json({ success: false, message: 'Package not found' });
    res.json({ success: true, message: 'Package deleted' });
  } catch (err) { next(err); }
};

const getAllPackagesAdmin = async (req, res, next) => {
  try {
    const packages = await Package.find().sort({ sortOrder: 1 });
    res.json({ success: true, data: packages });
  } catch (err) { next(err); }
};

module.exports = { getPackages, getPackageById, createPackage, updatePackage, deletePackage, getAllPackagesAdmin };
