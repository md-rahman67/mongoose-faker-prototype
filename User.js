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
    },

    isActive: {
        type: Boolean,
        default: true
    },

    joinedDate: {
        type: Date
    },

    hobbies: {
        type: [String]
    },

    marks: {
        type: [Number]
    },

    permissions: {
        type: [Boolean]
    }
});

const User = mongoose.model('User', UserSchema);
module.exports = User;