const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['city', 'town', 'village'],
    type: 'String',
    generate: () => faker.location.city()
}