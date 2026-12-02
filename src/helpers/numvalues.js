const { get } = require('mongoose');
const getConstraints = require('./getContstraints');

function numValues(options = {}, defaultMin, defaultMax) {
    const minOption = getConstraints(options.min);
    const maxOption = getConstraints(options.max);
    const min = minOption ?? Math.min(defaultMin, maxOption ?? defaultMax);
    const max = maxOption ?? Math.max(defaultMax, min);
    return { min, max };
}

module.exports = numValues;