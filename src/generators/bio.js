const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['bio', 'biography', 'userBio', 'profileBio'],
    type: 'String',
    generate: () => faker.person.bio()
};
