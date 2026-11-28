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
    dateOfBirth: Date,
    createdAt: Date,
    updatedAt: Date,
    joiningDate: Date,
    expiryDate: Date
});

const User = mongoose.model('User', UserSchema);
module.exports = User;