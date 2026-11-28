const { faker } = require('@faker-js/faker');

module.exports = {
    aliases: ['avatar', 'avatarUrl', 'profilePicture', 'profilePictureUrl', 'profileImage', 'profileImageUrl'],
    type: 'String',
    generate: () => faker.image.avatar()
};
