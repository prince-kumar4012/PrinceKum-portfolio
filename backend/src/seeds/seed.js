const mongoose = require('mongoose');
const env = require('../config/env');
const Admin = require('../models/Admin');
const Profile = require('../models/Profile');
const Service = require('../models/Service');
const Project = require('../models/Project');
const MarqueeIcon = require('../models/MarqueeIcon');
const {
  profileData,
  servicesData,
  projectsData,
  marqueeIconsData,
} = require('./resumeSeedData');

async function seedDatabase() {
  const uri = env.mongodbUri;
  if (!uri) {
    throw new Error('MONGODB_URI is required in .env before running seed.');
  }
  await mongoose.connect(uri);
  console.log('Connected to MongoDB for seeding...');

  const adminEmail = env.adminEmail;
  const adminPassword = env.adminPassword;
  if (adminEmail && adminPassword) {
    const existingAdmin = await Admin.findOne({ email: adminEmail });
    if (!existingAdmin) {
      const passwordHash = await Admin.hashPassword(adminPassword);
      await Admin.create({ name: 'Prince Kumar', email: adminEmail, passwordHash });
      console.log(`Created Admin account: ${adminEmail}`);
    }
  }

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

  console.log('Successfully seeded Prince Kumar dynamic profile, services, projects, marquee icons, and admin!');
  await mongoose.disconnect();
}

seedDatabase().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
