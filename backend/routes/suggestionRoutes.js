const express = require('express');
const { getSuggestions, createSuggestion, updateSuggestionStatus, likeSuggestion } = require('../controllers/suggestionController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();
router.use(protect);

router.get('/', getSuggestions);
router.post('/', authorize('student'), createSuggestion);
router.put('/:id/status', authorize('admin', 'hod'), updateSuggestionStatus);
router.put('/:id/like', likeSuggestion);

module.exports = router;
