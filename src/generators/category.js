const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['category', 'productCategory', 'itemCategory'],
    type: 'String',
    generate: () => faker.commerce.department()
};
