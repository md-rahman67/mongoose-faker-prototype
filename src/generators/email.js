const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ["email", "mail", "e-mail", "userEmail", "emailAddress"],
    type: "String",
    generate: () => faker.internet.email()
};