const generateNumber = require('../helpers/generateNumber');
const numValues = require('../helpers/numvalues');

module.exports = {
    aliases: ['discount', 'productDiscount', 'saleDiscount', 'discountPercentage', 'discountRate', 'discountAmount', 'discountValue', 'itemDiscount', 'itemDiscountPercentage', 'itemDiscountRate', 'itemDiscountAmount', 'itemDiscountValue'],
    type: 'Number',
    generate: (options) => {
        const { min, max } = numValues(options, 0, 100);
        return generateNumber(min, max, true);
    }
};