import { useState, useEffect } from 'react';
import { X, Activity, Calendar, User } from 'lucide-react';
import { storeAPI } from '../services/api';

const StorePopup = ({ store, onClose }) => {
    const [status, setStatus] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStoreStatus();
    }, [store]);

    const loadStoreStatus = async () => {
        setLoading(true);
        try {
            const response = await storeAPI.getStatus(store._id);
            setStatus(response.data);
        } catch (err) {
            console.error('Failed to load store status:', err);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (statusValue) => {
        const colors = {
            online: '#10b981',
            offline: '#6b7280',
            maintenance: '#f59e0b',
            error: '#ef4444',
        };
        return colors[statusValue] || '#6b7280';
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.popup} onClick={(e) => e.stopPropagation()}>
                <div style={styles.header}>
                    <div>
                        <h2 style={styles.title}>{store.storeName}</h2>
                        <p style={styles.storeId}>{store.storeId}</p>
                    </div>
                    <button onClick={onClose} style={styles.closeButton}>
                        <X size={24} />
                    </button>
                </div>

                <div style={styles.content}>
                    {loading ? (
                        <div style={styles.loadingContainer}>
                            <div className="spinner"></div>
                            <p>Loading status...</p>
                        </div>
                    ) : status ? (
                        <>
                            <div style={styles.section}>
                                <h3 style={styles.sectionTitle}>
                                    <Activity size={18} />
                                    Current Status
                                </h3>
                                <div style={styles.statusCard}>
                                    <div style={styles.statusRow}>
                                        <span style={styles.label}>Status</span>
                                        <span
                                            style={{
                                                ...styles.statusBadge,
                                                backgroundColor: getStatusColor(status.status),
                                            }}
                                        >
                      {status.status.toUpperCase()}
                    </span>
                                    </div>
                                    <div style={styles.statusRow}>
                                        <span style={styles.label}>Total Registers</span>
                                        <span style={styles.value}>{status.registerCount}</span>
                                    </div>
                                    <div style={styles.statusRow}>
                                        <span style={styles.label}>Active Registers</span>
                                        <span style={styles.value}>{status.activeRegisters}</span>
                                    </div>
                                    <div style={styles.statusRow}>
                                        <span style={styles.label}>Last Heartbeat</span>
                                        <span style={styles.value}>
                      {formatDate(status.lastHeartbeat)}
                    </span>
                                    </div>
                                    {status.errorMessage && (
                                        <div style={styles.errorMessage}>
                                            <strong>Error:</strong> {status.errorMessage}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div style={styles.section}>
                                <h3 style={styles.sectionTitle}>Store Information</h3>
                                <div style={styles.infoGrid}>
                                    <div style={styles.infoItem}>
                                        <span style={styles.label}>Location</span>
                                        <span style={styles.value}>{store.location}</span>
                                    </div>
                                    <div style={styles.infoItem}>
                                        <span style={styles.label}>Locale</span>
                                        <span style={styles.value}>{store.locale}</span>
                                    </div>
                                    <div style={styles.infoItem}>
                                        <span style={styles.label}>Environment</span>
                                        <span style={styles.value}>{store.environment}</span>
                                    </div>
                                    <div style={styles.infoItem}>
                                        <span style={styles.label}>Active</span>
                                        <span style={styles.value}>
                      {store.isActive ? 'Yes' : 'No'}
                    </span>
                                    </div>
                                </div>
                            </div>

                            {status.details && Object.keys(status.details).length > 0 && (
                                <div style={styles.section}>
                                    <h3 style={styles.sectionTitle}>Additional Details</h3>
                                    <div style={styles.detailsCard}>
                                        {Object.entries(status.details).map(([key, value]) => (
                                            <div key={key} style={styles.detailRow}>
                                                <span style={styles.label}>{key}</span>
                                                <span style={styles.value}>
                          {typeof value === 'object'
                              ? JSON.stringify(value)
                              : value}
                        </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div style={styles.section}>
                                <h3 style={styles.sectionTitle}>
                                    <Calendar size={18} />
                                    Timestamps
                                </h3>
                                <div style={styles.infoGrid}>
                                    <div style={styles.infoItem}>
                                        <span style={styles.label}>Created At</span>
                                        <span style={styles.value}>
                      {formatDate(store.createdAt)}
                    </span>
                                    </div>
                                    <div style={styles.infoItem}>
                                        <span style={styles.label}>Updated At</span>
                                        <span style={styles.value}>
                      {formatDate(store.updatedAt)}
                    </span>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div style={styles.errorState}>
                            <p>No status information available for this store.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: '20px',
    },
    popup: {
        backgroundColor: 'white',
        borderRadius: '12px',
        width: '100%',
        maxWidth: '700px',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: '24px',
        borderBottom: '1px solid #e5e7eb',
    },
    title: {
        fontSize: '24px',
        fontWeight: '600',
        color: '#1f2937',
        margin: '0 0 4px 0',
    },
    storeId: {
        fontSize: '14px',
        color: '#6b7280',
        margin: 0,
        fontFamily: 'monospace',
    },
    closeButton: {
        backgroundColor: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: '4px',
        color: '#6b7280',
        borderRadius: '4px',
    },
    content: {
        padding: '24px',
    },
    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '40px',
        color: '#6b7280',
    },
    section: {
        marginBottom: '24px',
    },
    sectionTitle: {
        fontSize: '16px',
        fontWeight: '600',
        color: '#1f2937',
        marginBottom: '12px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    statusCard: {
        backgroundColor: '#f9fafb',
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    statusRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statusBadge: {
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: '600',
        color: 'white',
    },
    infoGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap: '16px',
    },
    infoItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    label: {
        fontSize: '13px',
        color: '#6b7280',
        fontWeight: '500',
    },
    value: {
        fontSize: '14px',
        color: '#1f2937',
        fontWeight: '400',
    },
    detailsCard: {
        backgroundColor: '#f9fafb',
        borderRadius: '8px',
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    detailRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    errorMessage: {
        padding: '12px',
        backgroundColor: '#fee2e2',
        color: '#dc2626',
        borderRadius: '6px',
        fontSize: '13px',
    },
    errorState: {
        textAlign: 'center',
        padding: '40px',
        color: '#6b7280',
    },
};

export default StorePopup;