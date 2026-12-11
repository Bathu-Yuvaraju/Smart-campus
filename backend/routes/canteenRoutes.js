const express = require('express');
const { getFoodItems, createFoodItem, placeOrder, getOrders, updateOrderStatus, deleteFoodItem, toggleFoodAvailability } = require('../controllers/canteenController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();
router.use(protect);

router.get('/menu', getFoodItems);
router.post('/menu', authorize('admin', 'canteen'), createFoodItem);
router.delete('/menu/:id', authorize('admin', 'canteen'), deleteFoodItem);
router.put('/menu/:id/toggle', authorize('admin', 'canteen'), toggleFoodAvailability);
router.post('/orders', placeOrder);
router.get('/orders', getOrders);
router.put('/orders/:id', authorize('admin', 'staff', 'canteen'), updateOrderStatus);

module.exports = router;
