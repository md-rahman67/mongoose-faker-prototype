const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['currencyCode', 'currency', 'paymentCurrency', 'priceCurrency'],
    type: 'String',
    generate: () => faker.finance.currencyCode()
};
