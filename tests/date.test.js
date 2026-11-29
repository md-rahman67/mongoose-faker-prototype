const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateData } = require('../');

const mongoose = require('mongoose');

const dateSchema = new mongoose.Schema({
    from: {
        type: Date,
        min: new Date('2020-01-01'),
        max: new Date('2023-12-31')
    },
});

const User = mongoose.model('DateTestUser', dateSchema);

test("generate 100 users and check date range", async () => {
    const users = await generateData(User, 100);
    assert.strictEqual(users.length, 100);

    users.forEach(user => {
        assert.ok(user.from >= new Date('2020-01-01') && user.from <= new Date('2023-12-31'));
    });

});