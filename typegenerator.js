const User = require('./User.js');
const { faker } = require('@faker-js/faker');

const users = [];

// const fieldToFaker = {
//     name: faker.person.fullName,
//     email: faker.internet.email,
//     age: () => faker.number.int({ min: 18, max: 100 })
// };

function generateValue(field, schemaType) {
    // const generate = fieldToFaker[field];
    // if (generate) {
    //     return generate();
    // }

    if (schemaType.instance === 'String') {
        return faker.lorem.word();
    }

    if (schemaType.instance === 'Number') {
        return faker.number.int({ min: 1, max: 1000 });
    }

    if (schemaType.instance === 'Boolean') {
        return faker.datatype.boolean();
    }

    if (schemaType.instance === 'Date') {
        return faker.date.past();
    }

    if (schemaType.instance === 'Array') {

        const elementType = schemaType.getEmbeddedSchemaType()?.instance;

        if (elementType === 'String') {
            const arrStr = [];
            for (let i = 0; i < 3; i++) {
                arrStr.push(faker.lorem.word());
            }
            return arrStr;
        }

        if (elementType === 'Number') {
            const arrNum = [];
            for (let i = 0; i < 3; i++) {
                arrNum.push(faker.number.int({ min: 1, max: 1000 }));
            }
            return arrNum;
        }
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
        const value = generateValue(field, schemaType);

        if (value !== undefined) {
            userdata[field] = value;
        }

    }

    users.push(userdata);
}

console.log(users);

//* Type versions


