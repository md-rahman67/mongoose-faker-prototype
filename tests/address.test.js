const { test } = require("node:test");
const assert = require("node:assert/strict");
const { generateData } = require("../");

const mongoose = require("mongoose");

// Seven address generators. Each field is generated independently.
const addressSchema = new mongoose.Schema({
    address: String,
    street: String,
    city: String,
    state: String,
    country: String,
    countryCode: String,
    zipCode: String
});

const Address = mongoose.model("SemanticAddress", addressSchema);

test("generate 100 addresses and check address generators", async () => {
    const addresses = await generateData(Address, 100);
    assert.strictEqual(addresses.length, 100);

    addresses.forEach(address => {
        for (const field of ["address", "street", "city", "state", "country", "countryCode", "zipCode"]) {
            assert.strictEqual(typeof address[field], "string");
            assert.ok(address[field].trim().length > 0, field + " should not be empty");
        }

        assert.match(address.countryCode, /^[A-Z]{2}$/);
        // Postal codes stay strings to preserve leading zeros and separators.
        // Do not assume that independently generated fields describe one real place.
    });
});
