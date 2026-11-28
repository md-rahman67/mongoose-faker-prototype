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
    age: {
        type: Number,
        enum: [1, 3, 5]
    },
    address: {
        city: String,
        state: String,
        pincode: Number
    }
});

const User = mongoose.model('User', UserSchema);
module.exports = User;