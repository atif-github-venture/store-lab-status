import { Store, MapPin, Globe, Server } from 'lucide-react';

const StoreTile = ({ store, onClick }) => {
    const getStatusColor = (isActive) => {
        return isActive ? '#10b981' : '#6b7280';
    };

    const getStatusLabel = (isActive) => {
        return isActive ? 'Active' : 'Inactive';
    };

    return (
        <div
            onClick={onClick}
            style={{
                ...styles.tile,
                borderLeft: `4px solid ${getStatusColor(store.isActive)}`,
            }}
        >
            <div style={styles.header}>
                <div style={styles.iconContainer}>
                    <Store size={24} color="#3b82f6" />
                </div>
                <div
                    style={{
                        ...styles.statusBadge,
                        backgroundColor: store.isActive ? '#d1fae5' : '#f3f4f6',
                        color: getStatusColor(store.isActive),
                    }}
                >
                    {getStatusLabel(store.isActive)}
                </div>
            </div>

            <h3 style={styles.storeName}>{store.storeName}</h3>
            <p style={styles.storeId}>{store.storeId}</p>

            <div style={styles.details}>
                <div style={styles.detailRow}>
                    <MapPin size={14} color="#6b7280" />
                    <span style={styles.detailText}>{store.location}</span>
                </div>
                <div style={styles.detailRow}>
                    <Globe size={14} color="#6b7280" />
                    <span style={styles.detailText}>{store.locale}</span>
                </div>
                <div style={styles.detailRow}>
                    <Server size={14} color="#6b7280" />
                    <span style={styles.detailText}>{store.environment}</span>
                </div>
            </div>

            <div style={styles.footer}>
                <span style={styles.clickText}>Click for details →</span>
            </div>
        </div>
    );
};

const styles = {
    tile: {
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        cursor: 'pointer',
        transition: 'all 0.2s',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px',
    },
    iconContainer: {
        width: '48px',
        height: '48px',
        borderRadius: '8px',
        backgroundColor: '#eff6ff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    statusBadge: {
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: '500',
    },
    storeName: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#1f2937',
        margin: '0 0 4px 0',
    },
    storeId: {
        fontSize: '13px',
        color: '#6b7280',
        margin: '0 0 16px 0',
        fontFamily: 'monospace',
    },
    details: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        marginBottom: '16px',
    },
    detailRow: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    detailText: {
        fontSize: '13px',
        color: '#374151',
    },
    footer: {
        paddingTop: '12px',
        borderTop: '1px solid #f3f4f6',
    },
    clickText: {
        fontSize: '13px',
        color: '#3b82f6',
        fontWeight: '500',
    },
};

export default StoreTile;