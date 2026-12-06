const Service = require('../models/Service');
const { requireMongo, slugify } = require('../utils/helpers');

async function createService(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const { title, description, iconKey, isDefaultActive, order } = req.body || {};
    if (!title || !description) {
      return res.status(400).json({ success: false, error: 'Title and description are required.' });
    }

    const baseSlug = slugify(title) || `service-${Date.now()}`;
    const existing = await Service.findOne({ slug: baseSlug });
    const slug = existing ? `${baseSlug}-${Date.now()}` : baseSlug;

    if (isDefaultActive) {
      await Service.updateMany({}, { isDefaultActive: false });
    }

    const created = await Service.create({
      slug,
      title: String(title).trim(),
      description: String(description).trim(),
      iconKey: ['fullstack', 'frontend', 'backend'].includes(iconKey) ? iconKey : 'fullstack',
      isDefaultActive: Boolean(isDefaultActive),
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
    });

    return res.status(201).json({ success: true, service: created });
  } catch (error) {
    return next(error);
  }
}

async function updateService(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const { id } = req.params;
    const { title, description, iconKey, isDefaultActive, order } = req.body || {};

    if (isDefaultActive) {
      await Service.updateMany({ _id: { $ne: id } }, { isDefaultActive: false });
    }

    const updated = await Service.findByIdAndUpdate(
      id,
      {
        ...(title !== undefined ? { title: String(title).trim() } : {}),
        ...(description !== undefined ? { description: String(description).trim() } : {}),
        ...(iconKey !== undefined ? { iconKey } : {}),
        ...(isDefaultActive !== undefined ? { isDefaultActive: Boolean(isDefaultActive) } : {}),
        ...(order !== undefined ? { order: Number(order) } : {}),
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, error: 'Service not found.' });
    }

    return res.json({ success: true, service: updated });
  } catch (error) {
    return next(error);
  }
}

async function deleteService(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const deleted = await Service.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Service not found.' });
    }

    return res.json({ success: true, message: 'Service deleted.' });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createService,
  updateService,
  deleteService,
};
