const User = require('./User.js');
const { faker } = require('@faker-js/faker');

// console.log(User.schema.paths);
const users = [];

const fieldtofaker = {
    name: faker.person.fullName,
    email: faker.internet.email,
    age: () => faker.number.int({ min: 18, max: 100 })
};

for (let i = 0; i < 10; i++) {
    const userdata = {};
    for (const field in User.schema.paths) {

        const generator = fieldtofaker[field];
        const type = User.schema.paths[field].instance;

        if (generator) {
            userdata[field] = generator();
        } else if (type === 'String') {
            userdata[field] = faker.lorem.word();
        }

    }
    users.push(userdata);
}

console.log(users);



// console.log(fieldtofaker);

