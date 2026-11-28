const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['sku', 'productSku', 'itemSku', 'stockKeepingUnit'],
    type: 'String',
    generate: () => faker.string.alphanumeric({ length: 10, casing: 'upper' })
};
