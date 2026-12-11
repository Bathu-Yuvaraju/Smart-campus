const ErrorResponse = require('../utils/errorResponse');
const FoodItem = require('../models/FoodItem');
const Order = require('../models/Order');

// Food Items
exports.getFoodItems = async (req, res, next) => {
    try {
        const items = await FoodItem.find();
        res.status(200).json({ success: true, data: items });
    } catch (err) { next(err); }
};

exports.createFoodItem = async (req, res, next) => {
    try {
        const item = await FoodItem.create(req.body);
        res.status(201).json({ success: true, data: item });
    } catch (err) { next(err); }
};

exports.deleteFoodItem = async (req, res, next) => {
    try {
        await FoodItem.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, data: {} });
    } catch (err) { next(err); }
};

exports.toggleFoodAvailability = async (req, res, next) => {
    try {
        const item = await FoodItem.findById(req.params.id);
        item.availability = !item.availability;
        await item.save();
        res.status(200).json({ success: true, data: item });
    } catch (err) { next(err); }
};

// Orders
exports.placeOrder = async (req, res, next) => {
    try {
        req.body.studentId = req.user.id;
        const order = await Order.create(req.body);
        res.status(201).json({ success: true, data: order });
    } catch (err) { next(err); }
};

exports.getOrders = async (req, res, next) => {
    try {
        const canViewAll = ['admin', 'staff', 'canteen'].includes(req.user.role);
        const orders = await Order.find(canViewAll ? {} : { studentId: req.user.id })
            .populate('studentId', 'name email')
            .populate('items.foodItem', 'name price');
        res.status(200).json({ success: true, data: orders });
    } catch (err) { next(err); }
};

exports.updateOrderStatus = async (req, res, next) => {
    try {
        const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        res.status(200).json({ success: true, data: order });
    } catch (err) { next(err); }
};
