const Project = require('../models/Project');
const { requireMongo, slugify } = require('../utils/helpers');

function normalizeList(value, separator) {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(value || '')
    .split(separator)
    .map((item) => item.trim())
    .filter(Boolean);
}

async function createProject(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const {
      category,
      title,
      status,
      techStack,
      description,
      highlights,
      imageUrl,
      liveUrl,
      githubUrl,
      featured,
      order,
    } = req.body || {};

    if (!title || !description || !category) {
      return res.status(400).json({
        success: false,
        error: 'Category, title, and description are required.',
      });
    }

    const baseSlug = slugify(title) || `project-${Date.now()}`;
    const existing = await Project.findOne({ slug: baseSlug });
    const slug = existing ? `${baseSlug}-${Date.now()}` : baseSlug;

    const created = await Project.create({
      slug,
      category: String(category).trim(),
      title: String(title).trim(),
      status: status ? String(status).trim() : 'Live',
      techStack: normalizeList(techStack, ','),
      description: String(description).trim(),
      highlights: normalizeList(highlights, '\n'),
      imageUrl: imageUrl ? String(imageUrl).trim() : '/images/project-ambikaweds.jpg',
      liveUrl: liveUrl ? String(liveUrl).trim() : '#',
      githubUrl: githubUrl ? String(githubUrl).trim() : 'https://github.com/prince-kumar4012/',
      featured: Boolean(featured),
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
    });

    return res.status(201).json({ success: true, project: created });
  } catch (error) {
    return next(error);
  }
}

async function updateProject(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const { id } = req.params;
    const payload = { ...req.body };

    if (payload.techStack !== undefined) {
      payload.techStack = normalizeList(payload.techStack, ',');
    }

    if (payload.highlights !== undefined) {
      payload.highlights = normalizeList(payload.highlights, '\n');
    }

    delete payload._id;
    delete payload.__v;
    delete payload.createdAt;
    delete payload.updatedAt;

    const updated = await Project.findByIdAndUpdate(id, payload, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ success: false, error: 'Project not found.' });
    }

    return res.json({ success: true, project: updated });
  } catch (error) {
    return next(error);
  }
}

async function deleteProject(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Project not found.' });
    }

    return res.json({ success: true, message: 'Project deleted.' });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createProject,
  updateProject,
  deleteProject,
};
