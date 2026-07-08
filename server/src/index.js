import { app } from './app.js';
import { sequelize } from './config/database.js';
import './models/index.js';
import { env } from './config/env.js';

async function bootstrap() {
  await sequelize.authenticate();
  await sequelize.sync();
  app.listen(env.port, () => {
    console.log(`Texora API running on http://localhost:${env.port}`);
  });
}

bootstrap().catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});
