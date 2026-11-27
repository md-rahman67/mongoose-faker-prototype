function normalizeField(field) {
    return field.toLowerCase().replace(/[_\-\s]/g, '');
}

module.exports = normalizeField;