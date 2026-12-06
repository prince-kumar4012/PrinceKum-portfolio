const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const env = require('../config/env');
const { getDbStatus } = require('../config/db');
const { getJwtSecret } = require('../middleware/auth');

async function ensureDefaultAdmin() {
  if (!getDbStatus()) return null;

  const count = await Admin.countDocuments();
  if (count === 0) {
    const email = env.adminEmail;
    const password = env.adminPassword;
    if (!email || !password) {
      console.warn('ADMIN_EMAIL / ADMIN_PASSWORD not configured in .env; skipping default admin bootstrap.');
      return null;
    }
    const passwordHash = await Admin.hashPassword(password);
    await Admin.create({
      name: 'Prince Kumar',
      email,
      passwordHash,
    });
    console.log(`Default Admin initialized: ${email}`);
  }
  return true;
}

async function login(req, res, next) {
  try {
    if (!getDbStatus()) {
      return res.status(503).json({
        success: false,
        error: 'MongoDB is not connected. Start MongoDB to authenticate admin users.',
      });
    }

    await ensureDefaultAdmin();

    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Email and password are required.',
      });
    }

    const admin = await Admin.findOne({ email: String(email).toLowerCase().trim() });
    if (!admin) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password.',
      });
    }

    const isMatch = await admin.comparePassword(String(password));
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: 'Invalid email or password.',
      });
    }

    const token = jwt.sign(
      { id: admin._id.toString(), email: admin.email, name: admin.name },
      getJwtSecret(),
      { expiresIn: '7d' }
    );

    return res.json({
      success: true,
      token,
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (error) {
    return next(error);
  }
}

async function getMe(req, res, next) {
  try {
    if (!getDbStatus()) {
      return res.status(503).json({ success: false, error: 'MongoDB is not connected.' });
    }
    const admin = await Admin.findById(req.admin.id).select('-passwordHash').lean();
    if (!admin) {
      return res.status(404).json({ success: false, error: 'Admin user not found.' });
    }
    return res.json({ success: true, admin });
  } catch (error) {
    return next(error);
  }
}

async function changePassword(req, res, next) {
  try {
    if (!getDbStatus()) {
      return res.status(503).json({ success: false, error: 'MongoDB is not connected.' });
    }
    const { currentPassword, newPassword } = req.body || {};
    if (!currentPassword || !newPassword || String(newPassword).length < 6) {
      return res.status(400).json({
        success: false,
        error: 'Provide current password and a new password of at least 6 characters.',
      });
    }

    const admin = await Admin.findById(req.admin.id);
    if (!admin) {
      return res.status(404).json({ success: false, error: 'Admin user not found.' });
    }

    const valid = await admin.comparePassword(String(currentPassword));
    if (!valid) {
      return res.status(401).json({ success: false, error: 'Current password is incorrect.' });
    }

    admin.passwordHash = await Admin.hashPassword(String(newPassword));
    await admin.save();

    return res.json({ success: true, message: 'Admin password updated successfully.' });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  ensureDefaultAdmin,
  login,
  getMe,
  changePassword,
};
