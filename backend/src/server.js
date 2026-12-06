const env = require('./config/env');
const app = require('./app');
const { connectDB } = require('./config/db');
const { ensureInitialSeed } = require('./controllers/portfolioController');
const { ensureDefaultAdmin } = require('./controllers/authController');

async function start() {
  const connected = await connectDB();
  if (connected) {
    await ensureDefaultAdmin();
    await ensureInitialSeed();
  }

  app.listen(env.port, () => {
    console.log(`Prince Portfolio backend listening on port ${env.port} (${env.nodeEnv})`);
  });
}

start();
