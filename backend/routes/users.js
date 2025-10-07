const express = require('express');
const router = express.Router();
const User = require('../models/User');
const ChangeLog = require('../models/ChangeLog');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

// @route   GET /api/users
// @desc    Get all users
// @access  Private (Admin only)
router.get('/', auth, roleCheck('admin'), async (req, res) => {
    try {
        const users = await User.find()
            .select('-password')
            .sort({ createdAt: -1 });

        res.json({
            count: users.length,
            users
        });
    } catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private (Admin only)
router.get('/:id', auth, roleCheck('admin'), async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/users
// @desc    Create a new user
// @access  Private (Admin only)
router.post('/', auth, roleCheck('admin'), async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({
            $or: [{ email }, { username }]
        });

        if (existingUser) {
            return res.status(400).json({
                message: 'User with this email or username already exists'
            });
        }

        // Create new user
        const user = new User({
            username,
            email,
            password,
            role: role || 'viewer'
        });

        await user.save();

        // Create change log
        await ChangeLog.create({
            action: 'create',
            entity: 'user',
            entityId: user._id.toString(),
            userId: req.userId,
            username: req.user.username,
            newValues: {
                username: user.username,
                email: user.email,
                role: user.role
            }
        });

        res.status(201).json({
            message: 'User created successfully',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error('Create user error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/users/:id
// @desc    Update a user
// @access  Private (Admin only)
router.put('/:id', auth, roleCheck('admin'), async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const previousValues = {
            username: user.username,
            email: user.email,
            role: user.role,
            isActive: user.isActive
        };

        // Update fields
        const { username, email, password, role, isActive } = req.body;

        if (username) user.username = username;
        if (email) user.email = email;
        if (password) user.password = password;
        if (role) user.role = role;
        if (isActive !== undefined) user.isActive = isActive;

        await user.save();

        // Create change log
        await ChangeLog.create({
            action: 'update',
            entity: 'user',
            entityId: user._id.toString(),
            userId: req.userId,
            username: req.user.username,
            previousValues,
            newValues: {
                username: user.username,
                email: user.email,
                role: user.role,
                isActive: user.isActive
            }
        });

        res.json({
            message: 'User updated successfully',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                isActive: user.isActive
            }
        });
    } catch (error) {
        console.error('Update user error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/users/:id
// @desc    Delete a user
// @access  Private (Admin only)
router.delete('/:id', auth, roleCheck('admin'), async (req, res) => {
    try {
        // Prevent admin from deleting themselves
        if (req.params.id === req.userId.toString()) {
            return res.status(400).json({ message: 'Cannot delete your own account' });
        }

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const previousValues = {
            username: user.username,
            email: user.email,
            role: user.role
        };

        await User.findByIdAndDelete(req.params.id);

        // Create change log
        await ChangeLog.create({
            action: 'delete',
            entity: 'user',
            entityId: user._id.toString(),
            userId: req.userId,
            username: req.user.username,
            previousValues
        });

        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;