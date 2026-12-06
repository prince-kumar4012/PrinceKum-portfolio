const path = require('path');
const fs = require('fs');
const multer = require('multer');

const isServerless = Boolean(process.env.VERCEL);
const uploadsDir = path.join(__dirname, '..', '..', 'uploads');

if (!isServerless && !fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const diskStorage = multer.diskStorage({
  destination(_req, _file, cb) {
    cb(null, uploadsDir);
  },
  filename(_req, file, cb) {
    const safeExt = path.extname(file.originalname).toLowerCase();
    const baseName = path
      .basename(file.originalname, safeExt)
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .slice(0, 40);
    cb(null, `${baseName || 'asset'}-${Date.now()}${safeExt}`);
  },
});

const storage = isServerless ? multer.memoryStorage() : diskStorage;

const allowedMimeTypes = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/svg+xml',
  'application/pdf',
]);

function fileFilter(_req, file, cb) {
  if (allowedMimeTypes.has(file.mimetype)) {
    return cb(null, true);
  }
  return cb(new Error('Only JPG, PNG, WebP, SVG images or PDF files are allowed.'));
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: isServerless ? 3 * 1024 * 1024 : 10 * 1024 * 1024 },
});

module.exports = { upload, uploadsDir };
