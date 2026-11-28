const { faker } = require('@faker-js/faker');
const numValues = require('../helpers/numvalues');

module.exports = {
    aliases: ['price', 'productPrice'],
    type: 'Number',
    generate: (options) => {
        const { min, max } = numValues(options, 1000, 2000);
        return faker.number.float({ min, max, fractionDigits: 2 });
    }
}