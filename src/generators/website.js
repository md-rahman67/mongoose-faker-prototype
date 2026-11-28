const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['website', 'websiteUrl', 'homepage', 'homepageUrl', 'personalWebsite', 'companyWebsite'],
    type: 'String',
    generate: () => faker.internet.url()
};
