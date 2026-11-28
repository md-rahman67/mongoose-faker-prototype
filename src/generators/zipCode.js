const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['pincode', 'postalCode', 'zipCode', 'pin', 'zip'],
    type: 'String',
    generate: () => faker.location.zipCode()
}