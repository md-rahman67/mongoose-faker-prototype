const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateData } = require('../');

const mongoose = require('mongoose');

const defaultSchema = new mongoose.Schema({
    isActive: {
        type: Boolean,
        default: true
    },
    role: {
        type: String,
        default: 'user'
    },
    balance: {
        type: Number,
        default: 0
    }
});

const User = mongoose.model('defaultTestUser', defaultSchema);

test("generate 100 users and check whether defaults are applied correctly", async () => {
    const users = await generateData(User, 100);
    assert.strictEqual(users.length, 100);

    users.forEach(user => {
        assert.strictEqual(user.isActive, true);
        assert.strictEqual(user.role, 'user');
        assert.strictEqual(user.balance, 0);
    });

});