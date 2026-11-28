function numValues(options = {}, defaultMin, defaultMax) {
    const min = options.min ?? Math.min(defaultMin, options.max ?? defaultMax);
    const max = options.max ?? Math.max(defaultMax, min);
    return { min, max };
}

module.exports = numValues;