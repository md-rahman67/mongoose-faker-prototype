const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['countryCode', 'nationCode', 'isoCode', 'isoCountryCode', 'countryAbbreviation'],
    type: 'String',
    generate: () => faker.location.countryCode()
}