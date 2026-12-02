const { test } = require('node:test');
const assert = require('node:assert/strict');
const { isIP } = require('node:net');
const mongoose = require('mongoose');
const { generateData } = require('../');
const findGenerator = require('../src/helpers/findGenerator');
const normalizeField = require('../src/helpers/normalized');
const generators = require('../src/generators');

const cases = [
    ['imageUrl', value => {
        const url = new URL(value);
        assert.ok(['https:', 'http:'].includes(url.protocol));
        assert.ok(url.hostname.length > 0);
    }],
    ['currencyCode', value => assert.match(value, /^[A-Z]{3}$/)],
    ['fileName', value => {
        assert.ok(value.trim().length > 0);
        assert.match(value, /\.[^.\s]+$/);
        assert.doesNotMatch(value, /[\\/]/);
    }],
    ['ipAddress', value => assert.ok(isIP(value) > 0)]
];

for (const [name, check] of cases) {
    const generator = require(`../src/generators/${name}`);
    const Model = mongoose.model(`SemanticNew${name}`, new mongoose.Schema(
        Object.fromEntries(generator.aliases.map(alias => [alias, String]))
    ));

    test(`generate valid ${name} values for every alias`, async () => {
        const documents = await generateData(Model, 100);
        assert.equal(documents.length, 100);
        for (const document of documents) {
            for (const alias of generator.aliases) {
                assert.equal(typeof document[alias], 'string');
                check(document[alias]);
            }
        }
    });

    test(`${name} aliases match uniquely and support normalized nested paths`, () => {
        for (const alias of generator.aliases) {
            const matching = generators.filter(entry => entry.type === 'String' &&
                entry.aliases.some(value => normalizeField(value) === normalizeField(alias)));
            assert.deepEqual(matching, [generator]);
            assert.equal(findGenerator(alias, 'String'), generator);
            const separated = alias.replace(/([a-z])([A-Z])/g, '$1_$2').toUpperCase();
            assert.equal(findGenerator(`metadata.${separated}`, 'String'), generator);
            assert.equal(findGenerator(alias, 'Number'), undefined);
        }
    });
}
