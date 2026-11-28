const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['orderNumber', 'orderNo', 'orderCode', 'orderReference'],
    type: 'String',
    generate: () => 'ORD-' + faker.string.alphanumeric({ length: 12, casing: 'upper' })
};
