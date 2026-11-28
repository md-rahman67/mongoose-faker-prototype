const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['updatedAt', 'updatedOn', 'updatedDate', 'lastUpdated', 'modifiedAt', 'modifiedOn', 'lastModified'],
    type: 'Date',
    generate: () => faker.date.recent()
};
