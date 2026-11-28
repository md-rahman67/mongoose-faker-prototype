const { faker } = require('@faker-js/faker');
const numValues = require('../helpers/numvalues');

module.exports = {
    aliases: ['quantity', 'itemQuantity', 'qty', 'stockQuantity'],
    type: 'Number',
    generate: (options) => {
        const { min, max } = numValues(options, 1, 100);
        return faker.number.int({ min, max });
    }
}