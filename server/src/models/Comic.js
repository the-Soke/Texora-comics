import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';

export class Comic extends Model {}

Comic.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT, allowNull: false },
    genres: { type: DataTypes.JSON, allowNull: false },
    status: { type: DataTypes.ENUM('Ongoing', 'Completed', 'Hiatus'), defaultValue: 'Ongoing' },
    rating: { type: DataTypes.FLOAT, defaultValue: 0 },
    views: { type: DataTypes.INTEGER, defaultValue: 0 },
    coverGradient: { type: DataTypes.STRING(500), allowNull: false },
    bannerGradient: { type: DataTypes.STRING(500), allowNull: false },
    coverImageUrl: { type: DataTypes.STRING(1000), allowNull: true }
  },
  { sequelize, modelName: 'Comic' }
);
