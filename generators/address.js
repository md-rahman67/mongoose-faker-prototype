const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['address', 'location', 'residence', 'addressLine', 'addressLine1', 'addressLine2', 'streetAddress'],
    type: 'String',
    generate: () => faker.location.streetAddress()
}