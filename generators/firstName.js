const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['firstname', 'fname', 'f-name', 'first_name', 'first-name'],
    type: 'String',
    generate: () => faker.person.firstName()
};
