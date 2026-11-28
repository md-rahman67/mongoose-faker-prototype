const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['content', 'body', 'blogContent', 'postContent', 'articleContent', 'postBody', 'articleBody'],
    type: 'String',
    generate: () => faker.lorem.paragraphs(3)
};
