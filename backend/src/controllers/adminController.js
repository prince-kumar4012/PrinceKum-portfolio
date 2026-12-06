const Profile = require('../models/Profile');
const Service = require('../models/Service');
const Project = require('../models/Project');
const ContactMessage = require('../models/ContactMessage');
const MarqueeIcon = require('../models/MarqueeIcon');
const { requireMongo } = require('../utils/helpers');
const {
  profileData,
  servicesData,
  projectsData,
  marqueeIconsData,
} = require('../seeds/resumeSeedData');

// --- Dashboard Overview ---
async function getAdminOverview(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const [profile, services, projects, contacts, marqueeIcons] = await Promise.all([
      Profile.findOne({ slug: 'prince-kumar' }).lean(),
      Service.find().sort({ order: 1, createdAt: 1 }).lean(),
      Project.find().sort({ order: 1, createdAt: 1 }).lean(),
      ContactMessage.find().sort({ createdAt: -1 }).lean(),
      MarqueeIcon.find().sort({ order: 1, createdAt: 1 }).lean(),
    ]);

    return res.json({
      success: true,
      profile,
      services,
      projects,
      contacts,
      marqueeIcons,
      stats: {
        projectsCount: projects.length,
        servicesCount: services.length,
        marqueeCount: marqueeIcons.length,
        totalMessages: contacts.length,
        unreadMessages: contacts.filter((c) => c.status === 'new').length,
      },
    });
  } catch (error) {
    return next(error);
  }
}

// --- Profile & Resume Sections ---
async function upsertProfile(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    const body = req.body || {};
    const existing = await Profile.findOne({ slug: 'prince-kumar' }).lean();
    const merged = {
      ...(existing || profileData),
      ...body,
      slug: 'prince-kumar',
    };
    delete merged._id;
    delete merged.__v;
    delete merged.createdAt;
    delete merged.updatedAt;

    const updated = await Profile.findOneAndUpdate(
      { slug: 'prince-kumar' },
      merged,
      { upsert: true, new: true, runValidators: true }
    ).lean();

    return res.json({
      success: true,
      message: 'Profile updated successfully.',
      profile: updated,
    });
  } catch (error) {
    return next(error);
  }
}

// --- Media / Resume Upload ---
function handleUpload(req, res) {
  if (!req.file) {
    return res.status(400).json({ success: false, error: 'No file uploaded.' });
  }

  if (req.file.buffer) {
    const dataUri = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    return res.status(201).json({
      success: true,
      url: dataUri,
      filename: req.file.originalname,
      mimetype: req.file.mimetype,
      size: req.file.size,
    });
  }

  return res.status(201).json({
    success: true,
    url: `/uploads/${req.file.filename}`,
    filename: req.file.filename,
    mimetype: req.file.mimetype,
    size: req.file.size,
  });
}

// --- Explicit Seed / Reset from Resume Defaults ---
async function seedFromResume(req, res, next) {
  try {
    if (!requireMongo(res)) return;

    await Profile.findOneAndUpdate({ slug: 'prince-kumar' }, profileData, {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
    });

    await Service.deleteMany({});
    await Service.insertMany(servicesData);

    await Project.deleteMany({});
    await Project.insertMany(projectsData);

    await MarqueeIcon.deleteMany({});
    await MarqueeIcon.insertMany(marqueeIconsData);

    return res.json({
      success: true,
      message: 'MongoDB seeded with Prince Kumar resume defaults.',
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  getAdminOverview,
  upsertProfile,
  handleUpload,
  seedFromResume,
};
