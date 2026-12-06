require('dotenv').config();

function parseOrigins(raw) {
  return String(raw || '')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);
}

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  mongodbUri: (process.env.MONGODB_URI || '').trim(),
  clientOrigins: parseOrigins(process.env.CLIENT_ORIGIN),
  jwtSecret: (process.env.JWT_SECRET || '').trim() || 'change_this_jwt_secret_in_env',
  adminEmail: (process.env.ADMIN_EMAIL || '').toLowerCase().trim(),
  adminPassword: (process.env.ADMIN_PASSWORD || '').trim(),
  smtp: {
    host: (process.env.SMTP_HOST || '').trim() || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    user: (process.env.SMTP_USER || '').trim(),
    pass: (process.env.SMTP_PASS || '').trim(),
    receiverEmail: (process.env.CONTACT_RECEIVER_EMAIL || '').trim(),
  },
};

module.exports = env;
