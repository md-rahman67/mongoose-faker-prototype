const { test } = require("node:test");
const assert = require("node:assert/strict");
const { generateData } = require("../");

const mongoose = require("mongoose");

// These fields exercise all 11 personal generators with their default options.
const personalSchema = new mongoose.Schema({
    name: String,
    firstName: String,
    lastName: String,
    username: String,
    email: String,
    age: Number,
    phoneNumber: String,
    bio: String,
    avatar: String,
    website: String,
    password: String
});

const User = mongoose.model("SemanticPersonalUser", personalSchema);

test("generate 100 users and check personal generators", async () => {
    const users = await generateData(User, 100);
    assert.strictEqual(users.length, 100);

    users.forEach(user => {
        // Names can contain spaces, accents and punctuation, so do not restrict them.
        for (const field of ["name", "firstName", "lastName", "username", "email", "phoneNumber", "bio", "avatar", "website", "password"]) {
            assert.strictEqual(typeof user[field], "string");
            assert.ok(user[field].trim().length > 0, field + " should not be empty");
        }

        assert.match(user.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
        assert.match(user.phoneNumber, /^\+\d+$/);
        assert.strictEqual(user.password.length, 16);

        assert.strictEqual(typeof user.age, "number");
        assert.ok(Number.isInteger(user.age));
        assert.ok(user.age >= 0 && user.age <= 100);

        // URL parsing checks the format without making a network request.
        for (const field of ["avatar", "website"]) {
            const url = new URL(user[field]);
            assert.ok(url.protocol === "https:" || url.protocol === "http:");
            assert.ok(url.hostname.length > 0);
        }
    });
});
