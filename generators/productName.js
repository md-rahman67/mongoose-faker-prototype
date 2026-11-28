const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['productName', 'productTitle', 'itemName', 'itemTitle'],
    type: 'String',
    generate: () => faker.commerce.productName()
};
