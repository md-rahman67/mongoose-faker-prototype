const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: String,
    category: String,
    inStock: Boolean,
    quantity: Number,
    tags: [String],
    ratings: [Number],
    availability: [Boolean],
    createdAt: Date,
    sellerId: mongoose.Schema.Types.ObjectId
});

module.exports = mongoose.model('Product', productSchema);