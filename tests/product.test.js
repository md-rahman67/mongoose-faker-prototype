const { test } = require("node:test");
const assert = require("node:assert/strict");
const { generateData } = require("../");

const mongoose = require("mongoose");

// All ten product/order generators, using their normal numeric ranges.
const productSchema = new mongoose.Schema({
    productName: String,
    description: String,
    category: String,
    brand: String,
    sku: String,
    orderNumber: String,
    price: Number,
    quantity: Number,
    rating: Number,
    discount: Number
});

const Product = mongoose.model("SemanticProduct", productSchema);

test("generate 100 products and check product generators", async () => {
    const products = await generateData(Product, 100);
    assert.strictEqual(products.length, 100);

    products.forEach(product => {
        for (const field of ["productName", "description", "category", "brand", "sku", "orderNumber"]) {
            assert.strictEqual(typeof product[field], "string");
            assert.ok(product[field].trim().length > 0, field + " should not be empty");
        }
        assert.match(product.sku, /^[A-Z0-9]{10}$/);
        assert.match(product.orderNumber, /^ORD-[A-Z0-9]{12}$/);

        for (const field of ["price", "quantity", "rating", "discount"]) {
            assert.strictEqual(typeof product[field], "number");
            assert.ok(Number.isFinite(product[field]));
        }
        assert.ok(product.price >= 1000 && product.price <= 2000);
        assert.ok(product.quantity >= 1 && product.quantity <= 100);
        assert.ok(Number.isInteger(product.quantity));
        assert.ok(product.rating >= 1 && product.rating <= 5);
        assert.ok(product.discount >= 0 && product.discount <= 100);

        // Prices have at most two decimal places and ratings have at most one.
        // A small tolerance allows normal JavaScript floating-point rounding.
        const cents = product.price * 100;
        assert.ok(Math.abs(cents - Math.round(cents)) < 0.000001);
        const tenths = product.rating * 10;
        assert.ok(Math.abs(tenths - Math.round(tenths)) < 0.000001);
    });
});
