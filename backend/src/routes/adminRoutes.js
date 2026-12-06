const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const { upload } = require('../middleware/upload');
const {
  getAdminOverview,
  upsertProfile,
  handleUpload,
  seedFromResume,
} = require('../controllers/adminController');
const {
  createService,
  updateService,
  deleteService,
} = require('../controllers/serviceController');
const {
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');
const {
  updateContactStatus,
  deleteContactMessage,
} = require('../controllers/contactController');
const {
  createMarqueeIcon,
  deleteMarqueeIcon,
} = require('../controllers/marqueeController');

const router = express.Router();

router.use(requireAdmin);

router.get('/overview', getAdminOverview);
router.put('/profile', upsertProfile);

router.post('/services', createService);
router.put('/services/:id', updateService);
router.delete('/services/:id', deleteService);

router.post('/projects', createProject);
router.put('/projects/:id', updateProject);
router.delete('/projects/:id', deleteProject);

router.patch('/contacts/:id', updateContactStatus);
router.delete('/contacts/:id', deleteContactMessage);

router.post('/marquee-icons', createMarqueeIcon);
router.delete('/marquee-icons/:id', deleteMarqueeIcon);

router.post('/upload', upload.single('file'), handleUpload);
router.post('/seed', seedFromResume);

module.exports = router;
