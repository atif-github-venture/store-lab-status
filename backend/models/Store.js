const mongoose = require('mongoose');

const storeSchema = new mongoose.Schema({
    storeId: {
        type: String,
        required: [true, 'Store ID is required'],
        unique: true,
        trim: true
    },
    storeName: {
        type: String,
        required: [true, 'Store name is required'],
        trim: true
    },
    location: {
        type: String,
        required: [true, 'Location is required'],
        trim: true
    },
    locale: {
        type: String,
        required: [true, 'Locale is required'],
        trim: true,
        default: 'en-US'
    },
    environment: {
        type: String,
        required: [true, 'Environment is required'],
        enum: ['production', 'staging', 'development'],
        default: 'production'
    },
    isActive: {
        type: Boolean,
        default: true
    },
    metadata: {
        type: Map,
        of: String,
        default: {}
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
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
storeSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

// Index for faster queries
storeSchema.index({ location: 1, locale: 1, environment: 1 });
storeSchema.index({ storeId: 1 });
storeSchema.index({ isActive: 1 });

module.exports = mongoose.model('Store', storeSchema, 'stores_list');