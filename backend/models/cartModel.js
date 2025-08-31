const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    items: [
        {
            productId: {
                type: String
            },
            name: {
                type: String
            },
            image: {
                type: String
            },
            qty: {
                type: Number,
                default: 1
            },
            price: {
                type: Number
            },
            totPrice: {
                type: Number
            }
        }
    ]
})

module.exports = mongoose.model('Cart', cartSchema);