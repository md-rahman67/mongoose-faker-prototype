const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// user schema
const UserSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        required: true
    },
    nickname: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    }
});

const User = mongoose.model('User', UserSchema);
module.exports = User;