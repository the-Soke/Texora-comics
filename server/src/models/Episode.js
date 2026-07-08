import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';

export class Episode extends Model {}

Episode.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    number: { type: DataTypes.INTEGER, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    summary: { type: DataTypes.TEXT, allowNull: false },
    pages: { type: DataTypes.JSON, allowNull: false },
    releasedAt: { type: DataTypes.DATEONLY, allowNull: false },
    views: { type: DataTypes.INTEGER, defaultValue: 0 }
  },
  { sequelize, modelName: 'Episode' }
);
