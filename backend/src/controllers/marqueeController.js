const MarqueeIcon = require('../models/MarqueeIcon');
const { requireMongo } = require('../utils/helpers');

async function createMarqueeIcon(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const { name, iconUrl, order } = req.body || {};
    if (!name || !iconUrl) {
      return res.status(400).json({
        success: false,
        error: 'Icon name and icon image/URL are required.',
      });
    }

    const created = await MarqueeIcon.create({
      name: String(name).trim(),
      iconUrl: String(iconUrl).trim(),
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
    });

    return res.status(201).json({ success: true, marqueeIcon: created });
  } catch (error) {
    return next(error);
  }
}

async function deleteMarqueeIcon(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const deleted = await MarqueeIcon.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Marquee icon not found.' });
    }

    return res.json({ success: true, message: 'Marquee icon deleted.' });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createMarqueeIcon,
  deleteMarqueeIcon,
};
