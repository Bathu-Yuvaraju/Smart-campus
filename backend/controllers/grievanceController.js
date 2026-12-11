const ErrorResponse = require('../utils/errorResponse');
const Grievance = require('../models/Grievance');

// @desc    Get all grievances
// @route   GET /api/v1/grievances
// @access  Private
exports.getGrievances = async (req, res, next) => {
    try {
        let query;

        // Role-based access control
        if (req.user.role === 'student') {
            query = Grievance.find({ studentId: req.user.id });
        } else if (['admin', 'staff', 'hod'].includes(req.user.role)) {
            query = Grievance.find();
        } else {
            // Canteen or any other role has no access to grievances
            return res.status(200).json({
                success: true,
                count: 0,
                data: []
            });
        }

        const grievances = await query.populate('studentId', 'name email');

        res.status(200).json({
            success: true,
            count: grievances.length,
            data: grievances
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single grievance
// @route   GET /api/v1/grievances/:id
// @access  Private
exports.getGrievance = async (req, res, next) => {
    try {
        const grievance = await Grievance.findById(req.params.id)
            .populate('studentId', 'name email')
            .populate('assignedTo', 'name email');

        if (!grievance) {
            return next(
                new ErrorResponse(`Grievance not found with id of ${req.params.id}`, 404)
            );
        }

        // Make sure user is owner or admin/staff
        if (
            grievance.studentId._id.toString() !== req.user.id &&
            req.user.role === 'student'
        ) {
            return next(
                new ErrorResponse(`User not authorized to access this grievance`, 401)
            );
        }

        res.status(200).json({
            success: true,
            data: grievance
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Create new grievance
// @route   POST /api/v1/grievances
// @access  Private (Student)
exports.createGrievance = async (req, res, next) => {
    try {
        req.body.studentId = req.user.id;

        const grievance = await Grievance.create(req.body);

        res.status(201).json({
            success: true,
            data: grievance
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Update grievance status
// @route   PUT /api/v1/grievances/:id/status
// @access  Private (Admin/Staff/HOD)
exports.updateGrievanceStatus = async (req, res, next) => {
    try {
        let grievance = await Grievance.findById(req.params.id);

        if (!grievance) {
            return next(
                new ErrorResponse(`Grievance not found with id of ${req.params.id}`, 404)
            );
        }

        const { status, remarks } = req.body;

        grievance.status = status;
        if (remarks) {
            grievance.resolutionRemarks = remarks;
        }

        // Add to history
        grievance.history.push({
            status,
            updatedBy: req.user.id,
            remarks
        });

        await grievance.save();

        res.status(200).json({
            success: true,
            data: grievance
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Assign grievance
// @route   PUT /api/v1/grievances/:id/assign
// @access  Private (Admin/HOD)
exports.assignGrievance = async (req, res, next) => {
    try {
        let grievance = await Grievance.findById(req.params.id);

        if (!grievance) {
            return next(
                new ErrorResponse(`Grievance not found with id of ${req.params.id}`, 404)
            );
        }

        grievance.assignedTo = req.body.assignedTo;
        grievance.status = 'In Progress';

        await grievance.save();

        res.status(200).json({
            success: true,
            data: grievance
        });
    } catch (err) {
        next(err);
    }
};
