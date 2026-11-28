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
    name: String,
    email: [String],
    phone: [String],
    city: [String],
    age: [Number]
});

const User = mongoose.model('User', UserSchema);
module.exports = User;