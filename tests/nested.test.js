const { test } = require("node:test");
const assert = require("node:assert/strict");
const { generateData } = require("../");

const mongoose = require("mongoose");

const nestedSchema = new mongoose.Schema({
    name: String,
    address: {
        country: String,
        city: String,
        zip: String
    }
});

const User = mongoose.model("NestedTestUser", nestedSchema);

test("generate 10 users and check nested types validation", async () => {
    const users = await generateData(User, 10);
    assert.strictEqual(users.length, 10);

    users.forEach(user => {
        assert.strictEqual(typeof user.address.country, "string");
        assert.strictEqual(typeof user.address.city, "string");
        assert.strictEqual(typeof user.address.zip, "string");
    });
});