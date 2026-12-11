const mongoose = require('mongoose');

const FoodItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a food item name']
    },
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },
    category: {
        type: String,
        required: [true, 'Please add a category']
    },
    availability: {
        type: Boolean,
        default: true
    },
    image: String,
    preparationTime: Number, // in minutes
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('FoodItem', FoodItemSchema);
