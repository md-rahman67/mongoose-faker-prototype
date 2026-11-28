const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['username', 'userHandle', 'loginName', 'nickname'],
    type: 'String',
    generate: () => faker.internet.username()
};