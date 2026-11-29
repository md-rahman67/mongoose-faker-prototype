const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateData } = require('../');

const mongoose = require('mongoose');

const typeSchema = new mongoose.Schema({
    isActive: {
        type: Boolean
    },
    objectId: {
        type: mongoose.Schema.Types.ObjectId
    }
});

const User = mongoose.model('TypeTestUser', typeSchema);

test("generate 100 users and check types validation", async () => {
    const users = await generateData(User, 100);
    assert.strictEqual(users.length, 100);

    users.forEach(user => {
        assert.ok(typeof user.isActive === 'boolean');
        assert.ok(user.objectId instanceof mongoose.Types.ObjectId);
    });

});