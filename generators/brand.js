const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['brand', 'brandName', 'productBrand', 'itemBrand'],
    type: 'String',
    generate: () => faker.company.name()
};
