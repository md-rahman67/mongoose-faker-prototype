const generators = require('../generators');

function findGenerator(field, type) {
    return generators.find(generator =>
        generator.aliases.includes(field) &&
        generator.type === type
    );
}

module.exports = findGenerator;