const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const env = require('./config/env');
const { uploadsDir } = require('./middleware/upload');
const errorHandler = require('./middleware/errorHandler');
const apiRoutes = require('./routes');

const app = express();

// Trust first reverse proxy (Render, Railway, Nginx, etc.) for accurate rate limiting
app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);

      const allowedOrigins = env.clientOrigins;
      if (allowedOrigins.length === 0 || allowedOrigins.includes('*')) {
        return callback(null, true);
      }

      const normalizedOrigin = origin.trim().replace(/\/+$/, '');
      if (allowedOrigins.includes(normalizedOrigin)) {
        return callback(null, true);
      }

      return callback(new Error(`Origin ${origin} is not allowed by CORS`));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(uploadsDir));

app.get('/', (req, res) => {
  res.json({
    name: 'Prince Kumar Dynamic Portfolio & Admin CMS API',
    environment: env.nodeEnv,
    endpoints: [
      '/api/health',
      '/api/portfolio',
      '/api/projects',
      '/api/contact',
      '/api/auth/login',
      '/api/admin/overview',
      '/api/admin/marquee-icons',
    ],
  });
});

app.use('/api', apiRoutes);
app.use(errorHandler);

module.exports = app;
