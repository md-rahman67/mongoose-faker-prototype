const User = require('./User.js');
const { faker } = require('@faker-js/faker');

const users = [];

const fieldToFaker = {
    name: faker.person.fullName,
    email: faker.internet.email,
    age: () => faker.number.int({ min: 18, max: 100 })
};

function getFakerValue(field, schemaType) {
    const generate = fieldToFaker[field];
    if (generate) {
        return generate();
    }

    if (schemaType.instance === 'String') {
        return faker.lorem.word();
    }

    return undefined;
}

for (let i = 0; i < 10; i++) {
    const userdata = {};
    for (const field in User.schema.paths) {

        if (field === '_id' || field === '__v') {
            continue;
        }

        const schemaType = User.schema.paths[field];
        const value = getFakerValue(field, schemaType);

        if (value !== undefined) {
            userdata[field] = value;
        }

    }

    users.push(userdata);
}

console.log(users);
