const express = require('express');
const {
    getGrievances,
    getGrievance,
    createGrievance,
    updateGrievanceStatus,
    assignGrievance
} = require('../controllers/grievanceController');

const router = express.Router();

const { protect, authorize } = require('../middleware/authMiddleware');

router.use(protect);

router
    .route('/')
    .get(authorize('student', 'staff', 'hod', 'admin'), getGrievances)
    .post(authorize('student'), createGrievance);

router
    .route('/:id')
    .get(authorize('student', 'staff', 'hod', 'admin'), getGrievance);

router
    .route('/:id/status')
    .put(authorize('admin', 'staff', 'hod'), updateGrievanceStatus);

router
    .route('/:id/assign')
    .put(authorize('admin', 'hod'), assignGrievance);

module.exports = router;
