const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateData } = require('../');

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        minlength: 5,
        maxlength: 15
    },
    username: {
        type: String,
        minLength: 4,
        maxLength: 10
    },
    title: {
        type: String,
        enum: ['admin', 'user', 'moderator']
    },
    pin: {
        type: String,
        match: /^[A-Z]{3}[0-9]{4}$/
    }
});

const User = mongoose.model('StringTestUser', userSchema);

test("generate 100 users and check name string length", async () => {
    const users = await generateData(User, 100);
    assert.strictEqual(users.length, 100);
    users.forEach(user => {
        assert.ok(user.name.length >= 5 && user.name.length <= 15);
        assert.ok(user.username.length >= 4 && user.username.length <= 10);
    });

    users.forEach(user => {
        const titles = ["admin", "user", "moderator"];
        assert.ok(titles.includes(user.title));
    });

    users.forEach(user => {
        assert.ok(user.pin.match(/^[A-Z]{3}[0-9]{4}$/));
    });
});