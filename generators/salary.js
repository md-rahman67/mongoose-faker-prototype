const generateNumber = require('../helpers/generateNumber');
const numValues = require('../helpers/numvalues');

module.exports = {
    aliases: ['salary', 'employeeSalary'],
    type: 'Number',
    generate: (options) => {
        const { min, max } = numValues(options, 30000, 100000);
        return generateNumber(min, max, true);
    }
};