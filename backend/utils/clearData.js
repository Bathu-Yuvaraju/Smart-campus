const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const mongoose = require('mongoose');

// Import all models
const User = require('../models/User');
const FoodItem = require('../models/FoodItem');
const Broadcast = require('../models/Broadcast');
const Grievance = require('../models/Grievance');
const Order = require('../models/Order');
const Suggestion = require('../models/Suggestion');

const clearData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB...');

        // Delete all documents from all collections
        await Promise.all([
            User.deleteMany(),
            FoodItem.deleteMany(),
            Broadcast.deleteMany(),
            Grievance.deleteMany(),
            Order.deleteMany(),
            Suggestion.deleteMany()
        ]);

        console.log('Successfully deleted all data from the database.');

        // Optionally, if the user wants to still be able to login, 
        // we can re-create the basic admin/student users.
        // For now, let's keep it purely "delete".

        process.exit();
    } catch (err) {
        console.error('Error clearing data:', err);
        process.exit(1);
    }
};

clearData();
