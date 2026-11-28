function normalizeField(field) {
    const fieldName = field.split('.').pop();
    return fieldName.toLowerCase().replace(/[_\-\s]/g, '');
}

module.exports = normalizeField;