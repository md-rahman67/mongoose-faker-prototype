const { faker } = require('@faker-js/faker');

function generateNumber(min, max, decimal = false) {
    if (decimal || !Number.isInteger(min) || !Number.isInteger(max)) {
        return faker.number.float({ min, max });
    }

    return faker.number.int({ min, max });
}

module.exports = generateNumber;