const generateNumber = require('../helpers/generateNumber');
const numValues = require('../helpers/numvalues');

module.exports = {
    aliases: ['likes', 'likeCount', 'upvotes', 'downvotes', 'voteCount', 'reactionCount'],
    type: 'Number',
    generate: (options) => {
        const { min, max } = numValues(options, 0, 10000);
        return generateNumber(min, max, true);
    }
}