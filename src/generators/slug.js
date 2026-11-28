const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['slug', 'postSlug', 'blogSlug', 'articleSlug', 'urlSlug'],
    type: 'String',
    generate: () => faker.lorem.slug(3)
};
