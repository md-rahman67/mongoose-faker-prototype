const { faker } = require('@faker-js/faker');
const numValues = require('../helpers/numvalues');

module.exports = {
    aliases: ['rating', 'itemRating', 'productRating'],
    type: 'Number',
    generate: (options) => {
        const { min, max } = numValues(options, 1, 5);
        return faker.number.float({ min, max, fractionDigits: 1 });
    }
}