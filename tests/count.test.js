const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateData } = require('../');
const User = require('../examples/User.js');

test("generate 10 users", async () => {
    const users = await generateData(User, 10);
    assert.strictEqual(users.length, 10);
});

test('generate 0 users', async () => {
    const users = await generateData(User, 0);
    assert.deepStrictEqual(users, []);
});

test('generate 10 users by default', async () => {
    const users = await generateData(User);
    assert.strictEqual(users.length, 10);
});
