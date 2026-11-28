const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    products: [{
        name: String,
        category: [String]
    }]
});

module.exports = mongoose.model('Product', productSchema);
