const mongoose = require('mongoose');

const changeLogSchema = new mongoose.Schema({
    action: {
        type: String,
        required: [true, 'Action is required'],
        enum: ['create', 'update', 'delete', 'login', 'logout']
    },
    entity: {
        type: String,
        required: [true, 'Entity is required'],
        enum: ['store', 'user', 'status', 'auth']
    },
    entityId: {
        type: String
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    username: {
        type: String,
        required: true
    },
    changes: {
        type: Map,
        of: mongoose.Schema.Types.Mixed,
        default: {}
    },
    previousValues: {
        type: Map,
        of: mongoose.Schema.Types.Mixed,
        default: {}
    },
    newValues: {
        type: Map,
        of: mongoose.Schema.Types.Mixed,
        default: {}
    },
    ipAddress: {
        type: String
    },
    userAgent: {
        type: String
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

// Index for faster queries
changeLogSchema.index({ timestamp: -1 });
changeLogSchema.index({ userId: 1, timestamp: -1 });
changeLogSchema.index({ entity: 1, entityId: 1, timestamp: -1 });

module.exports = mongoose.model('ChangeLog', changeLogSchema, 'change_logs');