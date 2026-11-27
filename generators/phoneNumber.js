const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['phone', 'phoneNumber', 'mobile', 'mobileNumber'],
    type: 'String',
    generate: () => faker.phone.number({
        style: 'international'
    })
};