const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AddressSchema = new Schema({
    street: String,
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
        max: 25
    },
    phone: {
        type: String,
    },
    city: {
        type: String,
    },
    state: {
        type: String,
    },
    country: {
        type: String,
    },
    street: {
        type: String,
    },
    zipCode: {
        type: String,
    },
    countryCode: {
        type: String,
    }
});

const User = mongoose.model('User', UserSchema);
module.exports = User;