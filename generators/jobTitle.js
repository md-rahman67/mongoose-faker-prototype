const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['jobTitle', 'jobPosition', 'positionTitle', 'occupation'],
    type: 'String',
    generate: () => faker.person.jobTitle()
};
