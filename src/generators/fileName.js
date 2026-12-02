const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['fileName', 'originalFileName', 'attachmentName', 'uploadFileName'],
    type: 'String',
    generate: () => faker.system.fileName()
};
