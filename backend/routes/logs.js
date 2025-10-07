const express = require('express');
const router = express.Router();
const ChangeLog = require('../models/ChangeLog');
const auth = require('../middleware/auth');

// @route   GET /api/logs
// @desc    Get all change logs with filters
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const { entity, action, userId, startDate, endDate, limit = 100, page = 1 } = req.query;

        // Build filter query
        const filter = {};
        if (entity) filter.entity = entity;
        if (action) filter.action = action;
        if (userId) filter.userId = userId;

        if (startDate || endDate) {
            filter.timestamp = {};
            if (startDate) filter.timestamp.$gte = new Date(startDate);
            if (endDate) filter.timestamp.$lte = new Date(endDate);
        }

        const skip = (parseInt(page) - 1) * parseInt(limit);

        const [logs, total] = await Promise.all([
            ChangeLog.find(filter)
                .populate('userId', 'username email')
                .sort({ timestamp: -1 })
                .limit(parseInt(limit))
                .skip(skip),
            ChangeLog.countDocuments(filter)
        ]);

        res.json({
            logs,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                pages: Math.ceil(total / parseInt(limit))
            }
        });
    } catch (error) {
        console.error('Get logs error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/logs/stats
// @desc    Get log statistics
// @access  Private
router.get('/stats', auth, async (req, res) => {
    try {
        const { startDate, endDate } = req.query;

        const filter = {};
        if (startDate || endDate) {
            filter.timestamp = {};
            if (startDate) filter.timestamp.$gte = new Date(startDate);
            if (endDate) filter.timestamp.$lte = new Date(endDate);
        }

        const [actionStats, entityStats, userStats, totalLogs] = await Promise.all([
            ChangeLog.aggregate([
                { $match: filter },
                { $group: { _id: '$action', count: { $sum: 1 } } },
                { $sort: { count: -1 } }
            ]),
            ChangeLog.aggregate([
                { $match: filter },
                { $group: { _id: '$entity', count: { $sum: 1 } } },
                { $sort: { count: -1 } }
            ]),
            ChangeLog.aggregate([
                { $match: filter },
                { $group: { _id: '$username', count: { $sum: 1 } } },
                { $sort: { count: -1 } },
                { $limit: 10 }
            ]),
            ChangeLog.countDocuments(filter)
        ]);

        res.json({
            totalLogs,
            actionStats,
            entityStats,
            topUsers: userStats
        });
    } catch (error) {
        console.error('Get log stats error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/logs/:id
// @desc    Get log by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
    try {
        const log = await ChangeLog.findById(req.params.id)
            .populate('userId', 'username email');

        if (!log) {
            return res.status(404).json({ message: 'Log not found' });
        }

        res.json(log);
    } catch (error) {
        console.error('Get log error:', error);
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;