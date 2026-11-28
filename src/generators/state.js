const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['state', 'province', 'region'],
    type: 'String',
    generate: () => faker.location.state()
}