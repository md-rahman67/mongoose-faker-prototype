const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['summary', 'excerpt', 'postSummary', 'articleSummary', 'blogSummary'],
    type: 'String',
    generate: () => faker.lorem.sentences(2)
};
