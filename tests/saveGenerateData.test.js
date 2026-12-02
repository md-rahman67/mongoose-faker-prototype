const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');

const mongoose = require('mongoose');
const Schema = mongoose.Schema;


// user schema
const UserSchema = new Schema({
    name: String,
    email: {
        type: String,
        unique: true
    },
    age: {
        type: Number,
        min: 18,
        max: 60
    },
    phone: String,
    city: String,
    isActive: Boolean,
    createdAt: Date

});

const User = mongoose.model('User', UserSchema);

before(async () => {
    await mongoose.connect('mongodb://127.0.0.1:27017/seed-fake-data-test');
    await User.deleteMany({});
});

after(async () => {
    await User.deleteMany({});
    await mongoose.disconnect();
});

test('saveGenerateData should be exported', () => {
    const { saveGenerateData } = require('../index.js');

    assert.equal(typeof saveGenerateData, 'function');
});

test('saveGenerateData should save data to the database', async () => {
    const { saveGenerateData } = require('../index.js');

    const users = await saveGenerateData(User, 10);

    assert.equal(users.length, 10);

    const count = await User.countDocuments();
    assert.equal(count, 10);
});

test('saveGenerateData should save 0 data to the database', async () => {
    const { saveGenerateData } = require('../index.js');

    const beforeCount = await User.countDocuments();

    const users = await saveGenerateData(User, 0);

    const afterCount = await User.countDocuments();

    assert.deepEqual(users, []);
    assert.equal(afterCount, beforeCount);
});

test('saveGenerateData should reject invalid input without saving data', async () => {
    const { saveGenerateData } = require('../index.js');
    const beforeCount = await User.countDocuments();

    await assert.rejects(
        saveGenerateData(User, -1),
        /Count must be a non-negative integer/
    );
    await assert.rejects(
        saveGenerateData(User, 1, { tags: -1 }),
        /Invalid array length for tags/
    );

    const afterCount = await User.countDocuments();
    assert.equal(afterCount, beforeCount);
});
