const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['companyName', 'company', 'employer', 'employerName', 'organizationName'],
    type: 'String',
    generate: () => faker.company.name()
};
