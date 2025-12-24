const sequelize = require('../config/db');
const User = require('./User');
const Lead = require('./Lead');

// Associations
User.hasMany(Lead, { foreignKey: 'created_by' });
Lead.belongsTo(User, { foreignKey: 'created_by' });

const syncDatabase = async () => {
    try {
        await sequelize.sync({ force: false }); // force: false ensures we don't drop tables
        console.log('Database synced successfully.');
    } catch (error) {
        console.error('Error syncing database:', error);
    }
};

module.exports = {
    sequelize,
    User,
    Lead,
    syncDatabase
};
