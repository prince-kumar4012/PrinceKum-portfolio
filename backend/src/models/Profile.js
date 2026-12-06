const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, default: 'prince-kumar' },
    name: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    country: { type: String, required: true },
    brandPrefix: { type: String, required: true },
    brandAccent: { type: String, required: true },
    badgeText: { type: String, required: true },
    heroBio: { type: String, required: true },
    heroImageUrl: { type: String, default: '/images/prince-hero.jpg' },
    aboutImageUrl: { type: String, default: '/images/prince-about.jpg' },
    footerTagline: { type: String, default: 'FULL STACK DEVELOPER • MERN & NEXT.JS' },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    whatsappUrl: { type: String, required: true },
    githubUrl: { type: String, required: true },
    linkedinUrl: { type: String, required: true },
    resumeUrl: { type: String, required: true },
    aboutParagraphs: [{ type: String }],
    skills: [
      {
        category: { type: String, required: true },
        items: { type: String, required: true },
      },
    ],
    experience: [
      {
        period: { type: String, required: true },
        role: { type: String, required: true },
        company: { type: String, required: true },
        location: { type: String, required: true },
        highlights: [{ type: String }],
      },
    ],
    education: [
      {
        period: { type: String, required: true },
        degree: { type: String, required: true },
        institution: { type: String, required: true },
        location: { type: String, required: true },
      },
    ],
    achievements: [
      {
        label: { type: String, required: true },
        detail: { type: String, required: true },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);
