const mongoose = require('mongoose');
const { saveGenerateData } = require('../index.js');
const User = require('./User.js');

async function main() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/seed-fake-data-test');

        console.log('MongoDB connected');

        const users = await saveGenerateData(User, 0);

        console.log(`Inserted ${users.length} users`);

        const count = await User.countDocuments();
        console.log(`Total users in database: ${count}`);

    } catch (err) {
        console.error(err);
    } finally {
        await mongoose.disconnect();
    }
}

main();