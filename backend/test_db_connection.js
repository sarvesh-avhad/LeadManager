const sequelize = require('./config/db');
const User = require('./models/User');

async function testConnection() {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');

        await sequelize.sync(); // Ensure tables verify
        console.log('Models synced.');

        const users = await User.findAll();
        console.log('Current users count:', users.length);

        process.exit(0);
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        process.exit(1);
    }
}

testConnection();
