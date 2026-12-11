const ErrorResponse = require('../utils/errorResponse');
const Broadcast = require('../models/Broadcast');

exports.getBroadcasts = async (req, res, next) => {
    try {
        const broadcasts = await Broadcast.find().populate('publishedBy', 'name role').sort('-createdAt');
        res.status(200).json({ success: true, data: broadcasts });
    } catch (err) { next(err); }
};

exports.createBroadcast = async (req, res, next) => {
    try {
        req.body.publishedBy = req.user.id;
        const broadcast = await Broadcast.create(req.body);
        res.status(201).json({ success: true, data: broadcast });
    } catch (err) { next(err); }
};
