const User = require('./User.js');
const mongoose = require('mongoose');
const Product = require('./Product.js');
const { faker } = require('@faker-js/faker');
const numValues = require('./helpers/numvalues');


// const generators = require('./generators');
const findGenerator = require('./helpers/findGenerator');
const generateNumber = require('./helpers/generateNumber');

// console.log(findGenerator('email', 'String'));
// console.log(findGenerator('email', 'Number'));

function generateNestedDocument(schema) {
    const nestedDocument = {};

    for (const key in schema.paths) {
        if (key === '_id' || key === '__v') continue;

        const nestedType = schema.paths[key];
        const value = generateValue(key, nestedType);

        if (value !== undefined) {
            nestedDocument[key] = value;
        }
    }

    return nestedDocument;
}

function generateValue(field, schemaType) {

    if (schemaType.options.default !== undefined) {
        return undefined;
    }

    switch (schemaType.instance) {

        case 'String': {



            const { minlength, maxlength, match } = schemaType.options;

            if (schemaType.enumValues?.length) {
                return faker.helpers.arrayElement(schemaType.enumValues);
            }

            if (match instanceof RegExp) {
                return faker.helpers.fromRegExp(match);
            }

            if (minlength !== undefined || maxlength !== undefined) {
                const min = minlength ?? 1;
                const max = maxlength ?? Math.max(min, 20);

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
                return Array.from({ length: 3 }, () => generateNestedDocument(schemaType.schema));
            }

            const elementType = schemaType.getEmbeddedSchemaType();

            if (!elementType) return undefined;

            return Array.from({ length: 3 }, () =>
                generateValue(field, elementType)
            );
        }

        case 'Embedded': {
            return generateNestedDocument(schemaType.schema);
        }

        default:
            return undefined;
    }
}

async function generateData(model, count = 10) {

    const documents = [];
    const uniqueValues = new Map();

    for (let i = 0; i < count; i++) {

        const document = {};

        for (const field in model.schema.paths) {

            if (field === '_id' || field === '__v') {
                continue;
            }

            const schemaType = model.schema.paths[field];

            let value = generateValue(field, schemaType);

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

                    value = generateValue(field, schemaType);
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

async function main() {
    const users = await generateData(User, 5);
    const products = await generateData(Product, 5);

    // console.dir(products, { depth: null });
    console.dir(users, { depth: null });
}

main().catch(err => console.error(err));

