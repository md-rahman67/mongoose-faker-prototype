const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateData } = require('../');

const mongoose = require('mongoose');

const uniqueSchema = new mongoose.Schema({
    email: {
        type: String,
        unique: true
    }
});

const User = mongoose.model('uniqueTestUser', uniqueSchema);

test("generate 100 users and check whether unique constraints are enforced", async () => {
    const users = await generateData(User, 100);
    assert.strictEqual(users.length, 100);

    const emails = new Set();

    users.forEach(user => {
        emails.add(user.email);
    });

    assert.strictEqual(emails.size, 100);

});