const User = require('./User.js');
const mongoose = require('mongoose');
const Product = require('./Product.js');
const { faker } = require('@faker-js/faker');

function generateValue(field, schemaType) {

    switch (schemaType.instance) {

        case 'String':
            return faker.lorem.word();

        case 'Number':
            return faker.number.int({ min: 1, max: 1000 });

        case 'Boolean':
            return faker.datatype.boolean();

        case 'Date':
            return faker.date.past();

        case 'ObjectId':
            return new mongoose.Types.ObjectId();

        case 'Array': {
            const elementType = schemaType.getEmbeddedSchemaType();

            if (!elementType) return undefined;

            return Array.from({ length: 3 }, () =>
                generateValue(field, elementType)
            );
        }

        default:
            return undefined;
    }
}

function generateData(model, count = 10) {

    const documents = [];

    for (let i = 0; i < count; i++) {

        const document = {};

        for (const field in model.schema.paths) {

            if (field === '_id' || field === '__v') {
                continue;
            }

            const schemaType = model.schema.paths[field];

            const value = generateValue(field, schemaType);

            if (value !== undefined) {
                document[field] = value;
            }
        }

        documents.push(document);
    }

    return documents;
}

const users = generateData(User, 10);
const products = generateData(Product, 10);

console.log('Generated Users:', users);
console.log('Generated Products:', products);

