const Suggestion = require('../models/Suggestion');

exports.getSuggestions = async (req, res, next) => {
    try {
        const suggestions = await Suggestion.find().populate('studentId', 'name role').sort('-createdAt');
        res.status(200).json({ success: true, data: suggestions });
    } catch (err) { next(err); }
};

exports.createSuggestion = async (req, res, next) => {
    try {
        req.body.studentId = req.user.id;
        const suggestion = await Suggestion.create(req.body);
        res.status(201).json({ success: true, data: suggestion });
    } catch (err) { next(err); }
};

exports.updateSuggestionStatus = async (req, res, next) => {
    try {
        const suggestion = await Suggestion.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        res.status(200).json({ success: true, data: suggestion });
    } catch (err) { next(err); }
};

exports.likeSuggestion = async (req, res, next) => {
    try {
        const suggestion = await Suggestion.findById(req.params.id);
        if (suggestion.likes.includes(req.user.id)) {
            suggestion.likes = suggestion.likes.filter(id => id.toString() !== req.user.id);
        } else {
            suggestion.likes.push(req.user.id);
        }
        await suggestion.save();
        res.status(200).json({ success: true, data: suggestion });
    } catch (err) { next(err); }
};
