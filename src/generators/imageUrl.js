const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['imageUrl', 'thumbnailUrl', 'coverImageUrl', 'productImageUrl', 'bannerImageUrl'],
    type: 'String',
    generate: () => faker.image.url()
};
