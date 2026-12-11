const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const FoodItem = require('../models/FoodItem');
const Broadcast = require('../models/Broadcast');

const users = [
    {
        name: 'John Student',
        email: 'student@campus.com',
        password: 'password123',
        role: 'student',
        department: 'CSE'
    },
    {
        name: 'Jane HOD',
        email: 'hod@campus.com',
        password: 'password123',
        role: 'hod',
        department: 'CSE'
    },
    {
        name: 'Admin User',
        email: 'admin@campus.com',
        password: 'password123',
        role: 'admin',
        department: 'ADMIN'
    }
];

const foodItems = [
    { name: 'Veg Burger', price: 50, category: 'Snacks', availability: true },
    { name: 'Chicken Sandwich', price: 80, category: 'Snacks', availability: true },
    { name: 'Cold Coffee', price: 40, category: 'Beverages', availability: true },
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        await User.deleteMany();
        await FoodItem.deleteMany();
        await Broadcast.deleteMany();

        await User.create(users);
        await FoodItem.create(foodItems);

        console.log('Data seeded successfully');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();
