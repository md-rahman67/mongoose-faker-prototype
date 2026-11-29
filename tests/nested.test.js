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

const orderSchema = new mongoose.Schema({
    products: [{
        name: String,
        price: Number,
        quantity: Number
    }]
});

const Orders = mongoose.model('NestedTestOrder', orderSchema);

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

test("generate 10 Orders and check nested types validation", async () => {
    const orders = await generateData(Orders, 10, {
        products: 5
    });
    assert.strictEqual(orders.length, 10);

    orders.forEach(Odr => {
        assert.strictEqual(Odr.products.length, 5);

        Odr.products.forEach(product => {
            assert.strictEqual(typeof product.name, "string");
            assert.strictEqual(typeof product.price, "number");
            assert.strictEqual(typeof product.quantity, "number");
        });
    });
});

