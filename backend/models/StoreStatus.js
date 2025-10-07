const mongoose = require('mongoose');

const storeStatusSchema = new mongoose.Schema({
    storeId: {
        type: String,
        required: [true, 'Store ID is required'],
        ref: 'Store'
    },
    status: {
        type: String,
        enum: ['online', 'offline', 'maintenance', 'error'],
        default: 'online'
    },
    registerCount: {
        type: Number,
        default: 0
    },
    activeRegisters: {
        type: Number,
        default: 0
    },
    lastHeartbeat: {
        type: Date,
        default: Date.now
    },
    details: {
        type: Map,
        of: mongoose.Schema.Types.Mixed,
        default: {}
    },
    errorMessage: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Update timestamp on save
storeStatusSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Index for faster queries
storeStatusSchema.index({ storeId: 1, createdAt: -1 });
storeStatusSchema.index({ status: 1 });

module.exports = mongoose.model('StoreStatus', storeStatusSchema, 'current_status');