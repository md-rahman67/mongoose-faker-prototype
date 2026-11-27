const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const AddressSchema = new Schema({
    city: String,
    state: String,
    pincode: Number
});

// user schema
const UserSchema = new Schema({
    firstName: {
        type: String,
        required: true
    },
    lastName: {
        type: String,
        required: true
    },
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
    username: {
        type: String
    },

});

const User = mongoose.model('User', UserSchema);
module.exports = User;