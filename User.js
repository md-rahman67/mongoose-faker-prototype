const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// const AddressSchema = new Schema({
//     street: String,
//     city: String,
//     state: String,
//     pincode: Number
// });

// user schema
const UserSchema = new Schema({
    score: {
        type: Number,
        min: 0.1,
        max: 0.9
    }
});

const User = mongoose.model('User', UserSchema);
module.exports = User;