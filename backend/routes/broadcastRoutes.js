const express = require('express');
const { getBroadcasts, createBroadcast } = require('../controllers/broadcastController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();
router.use(protect);
router.get('/', getBroadcasts);
router.post('/', authorize('admin', 'hod', 'staff'), createBroadcast);
module.exports = router;
