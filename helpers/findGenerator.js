const generators = require('../generators');
const normalizeField = require('./normalized');

function findGenerator(field, type) {
    const normalizedField = normalizeField(field);
    return generators.find(generator =>
        generator.aliases.some(alias => normalizeField(alias) === normalizedField) &&
        generator.type === type
    );
}

module.exports = findGenerator;