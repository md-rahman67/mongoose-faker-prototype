const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['dateOfBirth', 'dob', 'birthDate', 'birthday'],
    type: 'Date',
    generate: () => faker.date.birthdate()
};
