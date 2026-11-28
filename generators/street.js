const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['street', 'streetName', 'road', 'roadName', 'home', 'house', 'apartment', 'flat', 'building'],
    type: 'String',
    generate: () => faker.location.street()
}