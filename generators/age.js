const { faker } = require('@faker-js/faker');
const numValues = require('../helpers/numvalues');
const generateNumber = require('../helpers/generateNumber');

module.exports = {
    aliases: ['age', 'userAge'],
    type: 'Number',
    generate: (options) => {
        const { min, max } = numValues(options, 0, 100);
        return generateNumber(min, max);
    }
};