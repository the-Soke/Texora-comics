import { Comic } from './Comic.js';
import { Episode } from './Episode.js';
import { User } from './User.js';

User.hasMany(Comic, { foreignKey: 'creatorId' });
Comic.belongsTo(User, { as: 'creator', foreignKey: 'creatorId' });
Comic.hasMany(Episode, { foreignKey: 'comicId' });
Episode.belongsTo(Comic, { foreignKey: 'comicId' });

export { Comic, Episode, User };
