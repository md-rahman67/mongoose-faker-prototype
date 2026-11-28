const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['title', 'blogTitle', 'postTitle', 'articleTitle', 'headline'],
    type: 'String',
    generate: () => faker.lorem.sentence({ min: 3, max: 8 })
};
