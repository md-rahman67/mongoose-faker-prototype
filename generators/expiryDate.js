const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['expiryDate', 'expirationDate', 'expiresAt', 'expiresOn', 'expiry', 'expiration'],
    type: 'Date',
    generate: () => faker.date.future()
};
