const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['ipAddress', 'ip', 'clientIp', 'clientIpAddress', 'remoteAddress', 'loginIp'],
    type: 'String',
    generate: () => faker.internet.ip()
};
