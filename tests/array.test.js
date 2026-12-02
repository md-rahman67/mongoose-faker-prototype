const { test } = require("node:test");
const assert = require("node:assert/strict");
const { generateData } = require("../");

const mongoose = require("mongoose");

const arraySchema = new mongoose.Schema({
    emails: {
        type: [String]
    },
    bio: {
        type: [String]
    },
    views: {
        type: [Number]
    }
});

const User = mongoose.model("ArrayTestUser", arraySchema);

test('generate arrays with 3 items by default', async () => {
    const users = await generateData(User, 10);
    assert.strictEqual(users.length, 10);

    users.forEach(user => {
        assert.strictEqual(user.emails.length, 3);
        assert.strictEqual(user.bio.length, 3);
        assert.strictEqual(user.views.length, 3);
    });
});

test("generate 100 users and check array types validation", async () => {
    const users = await generateData(User, 10, {
        emails: 5,
        bio: 10,
        views: 0
    });
    assert.strictEqual(users.length, 10);

    users.forEach(user => {
        assert.strictEqual(user.emails.length, 5);
        assert.strictEqual(user.bio.length, 10);
        assert.strictEqual(user.views.length, 0);
    });
});
