const mongoose = require('mongoose');
const env = require('./env');

let isDbConnected = false;

mongoose.connection.on('disconnected', () => {
  isDbConnected = false;
});

mongoose.connection.on('reconnected', () => {
  isDbConnected = true;
});

/**
 * Connect to MongoDB using the URI configured in .env.
 * Reuses active connections across serverless invocations.
 */
async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    isDbConnected = true;
    return true;
  }

  const uri = env.mongodbUri;
  if (!uri) {
    console.warn('MONGODB_URI is not configured in .env. Database connection skipped.');
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
    });
    isDbConnected = true;
    console.log(`MongoDB connected: ${mongoose.connection.host}`);
  } catch (error) {
    isDbConnected = false;
    console.warn(`MongoDB connection unavailable (${error.message}).`);
  }

  return isDbConnected;
}

function getDbStatus() {
  return (isDbConnected || mongoose.connection.readyState === 1) && mongoose.connection.readyState === 1;
}

module.exports = { connectDB, getDbStatus };
