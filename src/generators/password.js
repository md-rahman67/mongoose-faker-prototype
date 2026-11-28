const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['password', 'userPassword', 'accountPassword'],
    type: 'String',
    generate: () => faker.internet.password({ length: 16 })
};
