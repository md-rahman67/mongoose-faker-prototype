const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['createdAt', 'createdOn', 'createdDate', 'creationDate'],
    type: 'Date',
    generate: () => faker.date.past()
};
