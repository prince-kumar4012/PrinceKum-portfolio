const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    category: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    status: { type: String, default: 'Live', trim: true },
    techStack: [{ type: String, trim: true }],
    description: { type: String, required: true },
    highlights: [{ type: String }],
    imageUrl: { type: String, required: true },
    liveUrl: { type: String, default: '#' },
    githubUrl: { type: String, default: 'https://github.com/prince-kumar4012/' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
