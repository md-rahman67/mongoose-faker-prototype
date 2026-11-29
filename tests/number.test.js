const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateData } = require('../');
const User = require('../examples/User.js');

test("generate 100 users and check age numric range", async () => {
    const users = await generateData(User, 100);
    assert.strictEqual(users.length, 100);
    users.forEach(user => {
        assert.ok(user.age >= 18 && user.age <= 60);
    });
});