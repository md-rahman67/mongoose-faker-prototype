const mongoose = require('mongoose');
const Schema = mongoose.Schema;


// user schema
const UserSchema = new Schema({
    // name: String,
    // email: {
    //     type: String,
    //     unique: true
    // },
    // age: {
    //     type: Number,
    //     min: 18,
    //     max: 60
    // },
    // phone: String,
    // city: String,
    // isActive: Boolean,
    // createdAt: Date

    username: {
        type: String
    },
    nickname: {
        type: String
    }
});

const User = mongoose.model('User', UserSchema);
module.exports = User;