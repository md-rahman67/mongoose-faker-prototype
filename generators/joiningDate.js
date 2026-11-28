const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['joiningDate', 'joinDate', 'dateOfJoining', 'joinedAt', 'joinedOn', 'hireDate', 'hiredAt'],
    type: 'Date',
    generate: () => faker.date.past()
};
