const { test } = require("node:test");
const assert = require("node:assert/strict");
const { generateData } = require("../");

const mongoose = require("mongoose");

const invalidSchema = new mongoose.Schema({
    emails: {
        type: [String]
    }
});

const User = mongoose.model("InvalidTestUser", invalidSchema);

test('reject a string document count', async () => {
    await assert.rejects(
        generateData(User, '10'),
        /Count must be a non-negative integer/
    );
});

test('reject an array as arrayLengths', async () => {
    await assert.rejects(
        generateData(User, 1, []),
        /arrayLengths must be an object/
    );
});

test("reject a negative document count", async () => {
    await assert.rejects(
        generateData(User, -1),
        /Count must be a non-negative integer/
    );
});

test("reject a decimal document count", async () => {
    await assert.rejects(
        generateData(User, 1.5),
        /Count must be a non-negative integer/
    );
});

test("reject a negative array length", async () => {
    await assert.rejects(
        generateData(User, 1, { emails: -1 }),
        /Invalid array length for emails/
    );
});

test("reject a decimal array length", async () => {
    await assert.rejects(
        generateData(User, 1, { emails: 1.5 }),
        /Invalid array length for emails/
    );
});

test("reject an invalid arrayLengths argument", async () => {
    // arrayLengths must be an object, not null.
    await assert.rejects(
        generateData(User, 1, null),
        /arrayLengths must be an object/
    );
});
