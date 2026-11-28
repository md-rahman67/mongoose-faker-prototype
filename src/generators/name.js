const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['name', 'fullName', 'personName'],
    type: 'String',
    generate: () => faker.person.fullName()
};