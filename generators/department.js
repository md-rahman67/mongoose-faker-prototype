const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['department', 'departmentName', 'employeeDepartment'],
    type: 'String',
    generate: () => faker.helpers.arrayElement(['Engineering', 'Sales', 'Marketing', 'Human Resources', 'Finance', 'Operations', 'Customer Support', 'IT'])
};
