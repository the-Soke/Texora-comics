import { Sequelize } from 'sequelize';
import { env } from './env.js';

const commonOptions = {
  dialect: 'postgres',
  logging: false,
  dialectOptions: {
    connectTimeout: 3000,
    ssl: process.env.NODE_ENV === 'production' || process.env.DB_SSL === 'true'
      ? { require: true, rejectUnauthorized: false }
      : false
  }
};

export const sequelize = env.databaseUrl
  ? new Sequelize(env.databaseUrl, commonOptions)
  : new Sequelize(env.db.database, env.db.username, env.db.password, {
    ...commonOptions,
    host: env.db.host,
    port: env.db.port
  });
