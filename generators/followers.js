const generateNumber = require('../helpers/generateNumber');
const numValues = require('../helpers/numvalues');

module.exports = {
    aliases: [
        'followers',
        'followerCount',
        'following',
        'followingCount',
        'subscribers',
        'subscriberCount',
        'friendCount',
        'friendsCount',
        'connections',
        'connectionCount',
        'networkSize',
        'audienceSize',
        'communitySize',
        'memberCount',
        'membersCount',
        'supporters',
        'supporterCount',
        'fans',
        'fanCount'
    ],
    type: 'Number',
    generate: (options) => {
        const { min, max } = numValues(options, 0, 100000);
        return generateNumber(min, max);
    }
}