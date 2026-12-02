const mongoose = require('mongoose');
const { faker } = require('@faker-js/faker');
const numValues = require('../helpers/numvalues');

const findGenerator = require('../helpers/findGenerator');
const generateNumber = require('../helpers/generateNumber');
const getConstraints = require('../helpers/getConstraints');

function generateNestedDocument(schema, arrayLengths, parentField) {
    const nestedDocument = {};

    for (const key in schema.paths) {
        if (key === '_id' || key === '__v') continue;

        const fullPath = `${parentField}.${key}`;
        const nestedType = schema.paths[key];
        const value = generateValue(fullPath, nestedType, arrayLengths);

        if (value !== undefined) {
            nestedDocument[key] = value;
        }
    }

    return nestedDocument;
}

function generateValue(field, schemaType, arrayLengths) {

    if (schemaType.options.default !== undefined) {
        return undefined;
    }

    switch (schemaType.instance) {

        case 'String': {
            const { minlength, minLength, maxlength, maxLength, match } = schemaType.options;

            if (schemaType.enumValues?.length) {
                return faker.helpers.arrayElement(schemaType.enumValues);
            }

            const regex = getConstraints(match);

            if (regex instanceof RegExp) {
                const minimum = getConstraints(minlength ?? minLength) ?? 0;
                const maximum = getConstraints(maxlength ?? maxLength) ?? Infinity;
                const min = minimum ?? 0;
                const max = maximum ?? Infinity;

                for (let i = 0; i < 100; i++) {
                    const value = faker.helpers.fromRegExp(regex);

                    if (value.length >= min && value.length <= max) {
                        return value;
                    }
                }

                throw new Error(`Cannot generate valid string for ${field}`);
            }

            if (minlength !== undefined || minLength !== undefined || maxlength !== undefined || maxLength !== undefined) {
                const min = getConstraints(minlength ?? minLength) ?? (schemaType.options.required ? 1 : 0);
                const max = getConstraints(maxlength ?? maxLength) ?? Math.max(min, 20);

                return faker.string.alpha({
                    length: { min, max }
                });
            }

            const generator = findGenerator(field, schemaType.instance);

            if (generator) {
                return generator.generate();
            }

            return faker.lorem.word();
        }

        case 'Number': {

            if (schemaType.enumValues?.length) {
                return faker.helpers.arrayElement(schemaType.enumValues);
            }

            const { min, max } = numValues(schemaType.options, 1, 1000);

            const generator = findGenerator(field, schemaType.instance);

            if (generator) {
                return generator.generate(schemaType.options);
            }
            return generateNumber(min, max);
        }

        case 'Boolean': {

            return faker.datatype.boolean();
        }

        case 'Date': {
            const { min, max } = schemaType.options;

            if (min !== undefined || max !== undefined) {
                const from = min ?? new Date(0);
                const to = max ?? new Date();

                return faker.date.between({ from, to });
            }

            const generator = findGenerator(field, schemaType.instance);

            if (generator) {
                return generator.generate(schemaType.options);
            }
            return faker.date.past();
        }

        case 'ObjectId':
            return new mongoose.Types.ObjectId();

        case 'Array': {

            if (schemaType.schema) {
                return Array.from({ length: arrayLengths[field] ?? 3 }, () => generateNestedDocument(schemaType.schema, arrayLengths, field));
            }

            const elementType = schemaType.getEmbeddedSchemaType();

            if (!elementType) return undefined;

            return Array.from({ length: arrayLengths[field] ?? 3 }, () =>
                generateValue(field, elementType, arrayLengths)
            );
        }

        case 'Embedded': {
            return generateNestedDocument(schemaType.schema, arrayLengths, field);
        }

        default:
            return undefined;
    }
}

async function generateData(model, count = 10, arrayLengths = {}) {

    if (!Number.isInteger(count) || count < 0) {
        throw new Error('Count must be a non-negative integer');
    }

    if (typeof arrayLengths !== 'object' || arrayLengths === null || Array.isArray(arrayLengths)) {
        throw new Error('arrayLengths must be an object');
    }

    for (const field in arrayLengths) {
        const length = arrayLengths[field];

        if (!Number.isInteger(length) || length < 0) {
            throw new Error(`Invalid array length for ${field}`);
        }
    }


    const documents = [];
    const uniqueValues = new Map();

    for (let i = 0; i < count; i++) {

        const document = {};

        for (const field in model.schema.paths) {

            if (field === '_id' || field === '__v') {
                continue;
            }

            const schemaType = model.schema.paths[field];

            let value = generateValue(field, schemaType, arrayLengths);

            if (schemaType.options.unique && value !== undefined) {

                if (!uniqueValues.has(field)) {
                    uniqueValues.set(field, new Set());
                }

                const seen = uniqueValues.get(field);

                let attempts = 0;

                while (seen.has(value)) {
                    if (++attempts >= 100) {
                        throw new Error(
                            `Cannot generate unique value for ${field}`
                        );
                    }

                    value = generateValue(field, schemaType, arrayLengths);
                }

                seen.add(value);
            }

            if (value !== undefined) {
                document[field] = value;
            }
        }

        const instance = new model(document);

        await instance.validate();

        documents.push(instance.toObject());
    }

    return documents;
}

async function saveGenerateData(model, count = 10, arrayLengths = {}) {
    const documents = await generateData(model, count, arrayLengths);

    if (documents.length === 0) {
        return [];
    }

    return model.insertMany(documents);
}

module.exports = { generateData, saveGenerateData };


