const generateNumber = require('../helpers/generateNumber');
const numValues = require('../helpers/numvalues');

module.exports = {
    aliases: ['dislikes', 'dislikeCount', 'downvotes', 'downvoteCount'],
    type: 'Number',
    generate: (options) => {
        const { min, max } = numValues(options, 0, 10000);
        return generateNumber(min, max);
    }
}