const { test } = require('node:test');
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

test('saveGenerateData should be exported', () => {
    const { saveGenerateData } = require('../index.js');

    assert.equal(typeof saveGenerateData, 'function');
});

test('saveGenerateData should save data to the database', async () => {
    const { saveGenerateData } = require('../index.js');

    const users = await saveGenerateData(User, 10);

    assert.equal(users.length, 10);
});

test('saveGenerateData should save 0 data to the database', async () => {
    const { saveGenerateData } = require('../index.js');

    const users = await saveGenerateData(User, 0);

    assert.equal(users.length, 0);
});