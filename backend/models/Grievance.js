const mongoose = require('mongoose');

const GrievanceSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please add a title']
    },
    category: {
        type: String,
        enum: ['Academics', 'Infrastructure', 'Faculty', 'Hostel', 'Campus Facilities', 'Others'],
        required: [true, 'Please add a category']
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    attachments: [String],
    assignedTo: {
        type: mongoose.Schema.ObjectId,
        ref: 'User'
    },
    status: {
        type: String,
        enum: ['Submitted', 'Under Review', 'In Progress', 'Resolved', 'Rejected'],
        default: 'Submitted'
    },
    resolutionRemarks: String,
    history: [
        {
            status: String,
            updatedBy: {
                type: mongoose.Schema.ObjectId,
                ref: 'User'
            },
            updatedAt: {
                type: Date,
                default: Date.now
            },
            remarks: String
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Grievance', GrievanceSchema);
