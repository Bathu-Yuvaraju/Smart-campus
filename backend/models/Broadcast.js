const mongoose = require('mongoose');

const BroadcastSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title']
    },
    content: {
        type: String,
        required: [true, 'Please add content']
    },
    category: {
        type: String,
        enum: ['Exams', 'Academic Updates', 'Events', 'General Notices'],
        required: [true, 'Please add a category']
    },
    publishedBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    targetAudience: {
        type: String,
        enum: ['Student', 'Staff', 'All'],
        default: 'All'
    },
    expiresAt: Date,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Broadcast', BroadcastSchema);
