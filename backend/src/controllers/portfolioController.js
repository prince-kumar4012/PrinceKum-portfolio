const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Service = require('../models/Service');
const MarqueeIcon = require('../models/MarqueeIcon');
const { getDbStatus } = require('../config/db');
const {
  profileData,
  servicesData,
  projectsData,
  marqueeIconsData,
} = require('../seeds/resumeSeedData');

/**
 * Bootstrap MongoDB ONLY on an empty database at startup so deletions or edits
 * made in the Admin Dashboard are never overwritten on subsequent API reads.
 */
async function ensureInitialSeed() {
  if (!getDbStatus()) return false;

  const [profileCount, serviceCount, projectCount, marqueeCount] = await Promise.all([
    Profile.countDocuments(),
    Service.countDocuments(),
    Project.countDocuments(),
    MarqueeIcon.countDocuments(),
  ]);

  if (profileCount === 0 && serviceCount === 0 && projectCount === 0) {
    await Profile.create(profileData);
    await Service.insertMany(servicesData);
    await Project.insertMany(projectsData);
    if (marqueeCount === 0) {
      await MarqueeIcon.insertMany(marqueeIconsData);
    }
    console.log('Initialized empty MongoDB with Prince Kumar resume seed.');
  } else if (marqueeCount === 0) {
    await MarqueeIcon.insertMany(marqueeIconsData);
    console.log('Initialized MarqueeIcon collection in MongoDB.');
  }

  return true;
}

async function getPortfolioData(req, res, next) {
  try {
    if (!getDbStatus()) {
      return res.status(503).json({
        source: 'disconnected',
        error: 'MongoDB is not connected. Start MongoDB to load dynamic portfolio data.',
        profile: null,
        services: [],
        projects: [],
        marqueeIcons: [],
      });
    }

    const [profile, services, projects, marqueeIcons] = await Promise.all([
      Profile.findOne({ slug: 'prince-kumar' }).lean(),
      Service.find().sort({ order: 1, createdAt: 1 }).lean(),
      Project.find().sort({ order: 1, createdAt: 1 }).lean(),
      MarqueeIcon.find().sort({ order: 1, createdAt: 1 }).lean(),
    ]);

    return res.json({
      source: 'mongodb',
      profile: profile || null,
      services,
      projects,
      marqueeIcons,
    });
  } catch (error) {
    return next(error);
  }
}

async function getProjects(req, res, next) {
  try {
    if (!getDbStatus()) {
      return res.status(503).json({
        source: 'disconnected',
        error: 'MongoDB is not connected.',
        projects: [],
      });
    }

    const projects = await Project.find().sort({ order: 1, createdAt: 1 }).lean();
    return res.json({ source: 'mongodb', projects });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  ensureInitialSeed,
  getPortfolioData,
  getProjects,
};
