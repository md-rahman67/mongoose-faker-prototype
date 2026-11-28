const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['description', 'productDescription', 'itemDescription'],
    type: 'String',
    generate: () => faker.commerce.productDescription()
};
