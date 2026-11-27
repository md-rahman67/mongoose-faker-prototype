const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['age', 'userAge'],
    type: 'Number',
    generate: (options) => {
        const min = options.min ?? Math.min(18, options.max ?? 100);
        const max = options.max ?? Math.max(100, min);

        return faker.number.int({ min, max });
    }
};