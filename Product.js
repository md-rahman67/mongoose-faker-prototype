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
    description: {
        type: String,
        minlength: 10,
        maxlength: 200
    },
    category: {
        type: String,
        enum: ['Electronics', 'Clothing', 'Books', 'Home', 'Sports']
    },
    inStock: Boolean,
    quantity: Number,
    tags: [String],
    ratings: [{
        type: Number,
        min: 1,
        max: 5
    }],
    availability: [Boolean],
    createdAt: Date,
    sellerId: mongoose.Schema.Types.ObjectId,

    productCode: {
        type: String,
        match: /^[A-Z]{3}[0-9]{4}$/
    }
});

module.exports = mongoose.model('Product', productSchema);
