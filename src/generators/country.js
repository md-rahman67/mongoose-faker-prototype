const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['country', 'nation'],
    type: 'String',
    generate: () => faker.location.country()
}