function getConstraints(value) {
    return Array.isArray(value) ? value[0] : value;
}

module.exports = getConstraints;