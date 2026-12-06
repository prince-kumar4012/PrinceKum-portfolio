const app = require('../src/app');
const { connectDB, getDbStatus } = require('../src/config/db');
const { ensureInitialSeed } = require('../src/controllers/portfolioController');
const { ensureDefaultAdmin } = require('../src/controllers/authController');

let initPromise = null;

async function ensureReady() {
  if (getDbStatus()) return;

  if (!initPromise) {
    initPromise = (async () => {
      const connected = await connectDB();
      if (connected) {
        await ensureDefaultAdmin();
        await ensureInitialSeed();
      }
    })().finally(() => {
      if (!getDbStatus()) {
        initPromise = null;
      }
    });
  }

  await initPromise;
}

module.exports = async (req, res) => {
  await ensureReady();
  return app(req, res);
};
