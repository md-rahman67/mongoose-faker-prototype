const { test } = require("node:test");
const assert = require("node:assert/strict");
const { generateData } = require("../");

const mongoose = require("mongoose");

// No min/max options: these fields must use the five semantic date generators.
const semanticDateSchema = new mongoose.Schema({
    dateOfBirth: Date,
    createdAt: Date,
    updatedAt: Date,
    joiningDate: Date,
    expiryDate: Date
});

const Record = mongoose.model("SemanticDateRecord", semanticDateSchema);

test("generate 100 records and check semantic date generators", async () => {
    // Use the real time before and after generation, without freezing the clock.
    const before = Date.now();
    const records = await generateData(Record, 100);
    const after = Date.now();
    assert.strictEqual(records.length, 100);

    records.forEach(record => {
        for (const field of ["dateOfBirth", "createdAt", "updatedAt", "joiningDate", "expiryDate"]) {
            assert.ok(record[field] instanceof Date);
            assert.ok(Number.isFinite(record[field].getTime()));
        }

        for (const field of ["dateOfBirth", "createdAt", "updatedAt", "joiningDate"]) {
            assert.ok(record[field].getTime() <= after, field + " should be in the past");
        }
        assert.ok(record.expiryDate.getTime() >= before);
        // Dates are independent; updatedAt is not guaranteed to follow createdAt.
    });
});
