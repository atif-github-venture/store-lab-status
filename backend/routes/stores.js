const express = require('express');
const router = express.Router();
const Store = require('../models/Store');
const StoreStatus = require('../models/StoreStatus');
const ChangeLog = require('../models/ChangeLog');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

// @route   GET /api/stores
// @desc    Get all stores with filters
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const { location, locale, environment, isActive } = req.query;

        // Build filter query
        const filter = {};
        if (location) filter.location = location;
        if (locale) filter.locale = locale;
        if (environment) filter.environment = environment;
        if (isActive !== undefined) filter.isActive = isActive === 'true';

        const stores = await Store.find(filter)
            .populate('createdBy', 'username email')
            .populate('updatedBy', 'username email')
            .sort({ createdAt: -1 });

        res.json({
            count: stores.length,
            stores
        });
    } catch (error) {
        console.error('Get stores error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/stores/filters
// @desc    Get available filter options
// @access  Private
router.get('/filters', auth, async (req, res) => {
    try {
        const locations = await Store.distinct('location');
        const locales = await Store.distinct('locale');
        const environments = await Store.distinct('environment');

        res.json({
            locations: locations.sort(),
            locales: locales.sort(),
            environments: environments.sort()
        });
    } catch (error) {
        console.error('Get filters error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/stores/:id
// @desc    Get store by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
    try {
        const store = await Store.findById(req.params.id)
            .populate('createdBy', 'username email')
            .populate('updatedBy', 'username email');

        if (!store) {
            return res.status(404).json({ message: 'Store not found' });
        }

        res.json(store);
    } catch (error) {
        console.error('Get store error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/stores/:id/status
// @desc    Get latest status for a store
// @access  Private
router.get('/:id/status', auth, async (req, res) => {
    try {
        const store = await Store.findById(req.params.id);

        if (!store) {
            return res.status(404).json({ message: 'Store not found' });
        }

        // Get latest status
        const status = await StoreStatus.findOne({ storeId: store.storeId })
            .sort({ createdAt: -1 });

        if (!status) {
            return res.status(404).json({ message: 'No status found for this store' });
        }

        res.json(status);
    } catch (error) {
        console.error('Get store status error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/stores
// @desc    Create a new store
// @access  Private (Admin only)
router.post('/', auth, roleCheck('admin'), async (req, res) => {
    try {
        const { storeId, storeName, location, locale, environment, metadata } = req.body;

        // Check if store already exists
        const existingStore = await Store.findOne({ storeId });

        if (existingStore) {
            return res.status(400).json({ message: 'Store with this ID already exists' });
        }

        // Create store
        const store = new Store({
            storeId,
            storeName,
            location,
            locale,
            environment,
            metadata,
            createdBy: req.userId,
            updatedBy: req.userId
        });

        await store.save();

        // Create initial status
        await StoreStatus.create({
            storeId: store.storeId,
            status: 'offline',
            registerCount: 0,
            activeRegisters: 0
        });

        // Create change log
        await ChangeLog.create({
            action: 'create',
            entity: 'store',
            entityId: store._id.toString(),
            userId: req.userId,
            username: req.user.username,
            newValues: {
                storeId: store.storeId,
                storeName: store.storeName,
                location: store.location,
                locale: store.locale,
                environment: store.environment
            }
        });

        res.status(201).json({
            message: 'Store created successfully',
            store
        });
    } catch (error) {
        console.error('Create store error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/stores/:id
// @desc    Update a store
// @access  Private (Admin only)
router.put('/:id', auth, roleCheck('admin'), async (req, res) => {
    try {
        const store = await Store.findById(req.params.id);

        if (!store) {
            return res.status(404).json({ message: 'Store not found' });
        }

        const previousValues = {
            storeName: store.storeName,
            location: store.location,
            locale: store.locale,
            environment: store.environment,
            isActive: store.isActive
        };

        // Update fields
        const { storeName, location, locale, environment, isActive, metadata } = req.body;

        if (storeName) store.storeName = storeName;
        if (location) store.location = location;
        if (locale) store.locale = locale;
        if (environment) store.environment = environment;
        if (isActive !== undefined) store.isActive = isActive;
        if (metadata) store.metadata = metadata;

        store.updatedBy = req.userId;

        await store.save();

        // Create change log
        await ChangeLog.create({
            action: 'update',
            entity: 'store',
            entityId: store._id.toString(),
            userId: req.userId,
            username: req.user.username,
            previousValues,
            newValues: {
                storeName: store.storeName,
                location: store.location,
                locale: store.locale,
                environment: store.environment,
                isActive: store.isActive
            }
        });

        res.json({
            message: 'Store updated successfully',
            store
        });
    } catch (error) {
        console.error('Update store error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/stores/:id
// @desc    Delete a store
// @access  Private (Admin only)
router.delete('/:id', auth, roleCheck('admin'), async (req, res) => {
    try {
        const store = await Store.findById(req.params.id);

        if (!store) {
            return res.status(404).json({ message: 'Store not found' });
        }

        const previousValues = {
            storeId: store.storeId,
            storeName: store.storeName,
            location: store.location
        };

        await Store.findByIdAndDelete(req.params.id);

        // Create change log
        await ChangeLog.create({
            action: 'delete',
            entity: 'store',
            entityId: store._id.toString(),
            userId: req.userId,
            username: req.user.username,
            previousValues
        });

        res.json({ message: 'Store deleted successfully' });
    } catch (error) {
        console.error('Delete store error:', error);
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/stores/:id/status
// @desc    Update store status
// @access  Private (Admin only)
router.post('/:id/status', auth, roleCheck('admin'), async (req, res) => {
    try {
        const store = await Store.findById(req.params.id);

        if (!store) {
            return res.status(404).json({ message: 'Store not found' });
        }

        const { status, registerCount, activeRegisters, details, errorMessage } = req.body;

        const storeStatus = new StoreStatus({
            storeId: store.storeId,
            status,
            registerCount,
            activeRegisters,
            details,
            errorMessage,
            lastHeartbeat: new Date()
        });

        await storeStatus.save();

        // Create change log
        await ChangeLog.create({
            action: 'update',
            entity: 'status',
            entityId: store._id.toString(),
            userId: req.userId,
            username: req.user.username,
            newValues: {
                status,
                registerCount,
                activeRegisters
            }
        });

        res.status(201).json({
            message: 'Store status updated successfully',
            status: storeStatus
        });
    } catch (error) {
        console.error('Update store status error:', error);
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;