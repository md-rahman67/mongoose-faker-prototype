const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AddressSchema = new Schema({
    city: String,
    state: String,
    pincode: Number
});

// user schema
const UserSchema = new Schema({
    name: {
        type: String
    },
    email: {
        type: String,
        unique: true
    },
    age: {
        type: Number,
        required: true,
        min: 18,
        max: 80
    },
    nickname: {
        type: String,
        minlength: 3,
        maxlength: 20
    },
    price: {
        type: Number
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
    },

    address: {
        type: [AddressSchema]
    }
});

const User = mongoose.model('User', UserSchema);
module.exports = User;