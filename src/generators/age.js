const numValues = require('../helpers/numvalues');
const generateNumber = require('../helpers/generateNumber');

module.exports = {
    aliases: ['age', 'userAge'],
    type: 'Number',
    generate: (options) => {
        const { min, max } = numValues(options, 18, 60);
        return generateNumber(min, max);
    }
};