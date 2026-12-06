const mongoose = require('mongoose');

const marqueeIconSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Icon name is required'],
      trim: true,
    },
    iconUrl: {
      type: String,
      required: [true, 'Icon image or URL is required'],
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MarqueeIcon', marqueeIconSchema);
