const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['lastName', 'surname', 'familyName', 'lname', 'last_name', 'last-name', 'last-name', 'lastname'],
    type: 'String',
    generate: () => faker.person.lastName()
};