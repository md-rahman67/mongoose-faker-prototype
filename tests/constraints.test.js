const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateData } = require('../');
const mongoose = require('mongoose');

const numberSchema = new mongoose.Schema({
    minimum: { type: Number, min: 18 },
    maximum: { type: Number, max: 60 },
    range: { type: Number, min: 18, max: 60 },
    messageMinimum: { type: Number, min: [18, 'Too young'] },
    messageMaximum: { type: Number, max: [60, 'Too old'] },
    age: { type: Number, min: [18, 'Too young'], max: [60, 'Too old'] },
    price: { type: Number, min: [10, 'Too low'], max: [20, 'Too high'] }
});

const NumberRecord = mongoose.model('ConstraintNumberRecord', numberSchema);

test('generate 100 records and check plain and custom-message number constraints', async () => {
    const records = await generateData(NumberRecord, 100);
    assert.strictEqual(records.length, 100);

    records.forEach(record => {
        assert.ok(record.minimum >= 18);
        assert.ok(record.maximum <= 60);
        assert.ok(record.range >= 18 && record.range <= 60);
        assert.ok(record.messageMinimum >= 18);
        assert.ok(record.messageMaximum <= 60);
        assert.ok(record.age >= 18 && record.age <= 60);
        assert.ok(record.price >= 10 && record.price <= 20);
    });
});

const stringSchema = new mongoose.Schema({
    minimum: { type: String, minlength: 5 },
    maximum: { type: String, maxlength: 15 },
    messageMinimum: { type: String, minlength: [5, 'Too short'] },
    messageMaximum: { type: String, maxlength: [15, 'Too long'] },
    name: { type: String, minlength: [5, 'Too short'], maxlength: [15, 'Too long'] },
    username: { type: String, minLength: [5, 'Too short'], maxLength: [15, 'Too long'] },
    requiredName: { type: String, required: true, maxlength: 15 },
    requiredMessage: { type: String, required: true, maxlength: [15, 'Too long'] },
    empty: { type: String, maxlength: 0 }
});

const StringRecord = mongoose.model('ConstraintStringRecord', stringSchema);

test('generate 100 records and check string lengths and required fields', async () => {
    const records = await generateData(StringRecord, 100);
    assert.strictEqual(records.length, 100);

    records.forEach(record => {
        assert.ok(record.minimum.length >= 5);
        assert.ok(record.maximum.length <= 15);
        assert.ok(record.messageMinimum.length >= 5);
        assert.ok(record.messageMaximum.length <= 15);
        assert.ok(record.name.length >= 5 && record.name.length <= 15);
        assert.ok(record.username.length >= 5 && record.username.length <= 15);
        assert.ok(record.requiredName.length >= 1 && record.requiredName.length <= 15);
        assert.ok(record.requiredMessage.length >= 1 && record.requiredMessage.length <= 15);
        assert.strictEqual(record.empty, '');
    });
});

const regexSchema = new mongoose.Schema({
    code: { type: String, match: /^[A-Z]{1,20}$/, minlength: 5, maxlength: 15 },
    messageCode: {
        type: String,
        match: [/^[A-Z]{1,20}$/, 'Use capital letters'],
        minlength: [5, 'Too short'],
        maxlength: [15, 'Too long']
    }
});

const RegexRecord = mongoose.model('ConstraintRegexRecord', regexSchema);

test('generate 100 records and check regex with length constraints and messages', async () => {
    const records = await generateData(RegexRecord, 100);
    assert.strictEqual(records.length, 100);

    records.forEach(record => {
        assert.match(record.code, /^[A-Z]{5,15}$/);
        assert.match(record.messageCode, /^[A-Z]{5,15}$/);
    });
});
