const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateData } = require('../');
const User = require('../examples/User.js');

test("generate 10 users", async () => {
    const users = await generateData(User, 10);
    assert.strictEqual(users.length, 10);
});