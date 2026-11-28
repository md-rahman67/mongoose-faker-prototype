const generateNumber = require('../helpers/generateNumber');
const numValues = require('../helpers/numvalues');

module.exports = {
    aliases: ['views', 'viewCount', 'impressions', 'impressionCount', 'pageViews', 'pageViewCount', 'clicks', 'clickCount', 'visits', 'visitCount'],
    type: 'Number',
    generate: (options) => {
        const { min, max } = numValues(options, 0, 100000);
        const roundedMin = Math.ceil(min);  // 2 (rounds up)
        const roundedMax = Math.floor(max); // 4 (rounds down)
        return generateNumber(roundedMin, roundedMax);
    }
}