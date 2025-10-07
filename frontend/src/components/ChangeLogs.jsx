import { useState, useEffect } from 'react';
import { logAPI } from '../services/api';
import { FileText, Filter, Calendar, User, Activity } from 'lucide-react';

const ChangeLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        entity: '',
        action: '',
        limit: 50,
        page: 1,
    });
    const [pagination, setPagination] = useState(null);

    useEffect(() => {
        loadLogs();
    }, [filters]);

    const loadLogs = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await logAPI.getAll(filters);
            setLogs(response.data.logs);
            setPagination(response.data.pagination);
        } catch (err) {
            setError('Failed to load logs');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (name, value) => {
        setFilters({ ...filters, [name]: value, page: 1 });
    };

    const handlePageChange = (newPage) => {
        setFilters({ ...filters, page: newPage });
    };

    const getActionColor = (action) => {
        const colors = {
            create: '#10b981',
            update: '#3b82f6',
            delete: '#ef4444',
            login: '#8b5cf6',
            logout: '#6b7280',
        };
        return colors[action] || '#6b7280';
    };

    const getEntityIcon = (entity) => {
        const icons = {
            store: '🏪',
            user: '👤',
            status: '📊',
            auth: '🔐',
        };
        return icons[entity] || '📄';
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
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>Change Logs</h1>
                    <p style={styles.subtitle}>Track all system changes and activities</p>
                </div>
            </div>

            <div style={styles.filterSection}>
                <div style={styles.filterHeader}>
                    <Filter size={18} />
                    <span style={styles.filterTitle}>Filters</span>
                </div>
                <div style={styles.filterGrid}>
                    <div style={styles.filterGroup}>
                        <label style={styles.filterLabel}>Entity</label>
                        <select
                            value={filters.entity}
                            onChange={(e) => handleFilterChange('entity', e.target.value)}
                            style={styles.select}
                        >
                            <option value="">All Entities</option>
                            <option value="store">Store</option>
                            <option value="user">User</option>
                            <option value="status">Status</option>
                            <option value="auth">Auth</option>
                        </select>
                    </div>

                    <div style={styles.filterGroup}>
                        <label style={styles.filterLabel}>Action</label>
                        <select
                            value={filters.action}
                            onChange={(e) => handleFilterChange('action', e.target.value)}
                            style={styles.select}
                        >
                            <option value="">All Actions</option>
                            <option value="create">Create</option>
                            <option value="update">Update</option>
                            <option value="delete">Delete</option>
                            <option value="login">Login</option>
                            <option value="logout">Logout</option>
                        </select>
                    </div>

                    <div style={styles.filterGroup}>
                        <label style={styles.filterLabel}>Limit</label>
                        <select
                            value={filters.limit}
                            onChange={(e) => handleFilterChange('limit', parseInt(e.target.value))}
                            style={styles.select}
                        >
                            <option value="25">25</option>
                            <option value="50">50</option>
                            <option value="100">100</option>
                        </select>
                    </div>
                </div>
            </div>

            {error && <div style={styles.error}>{error}</div>}

            {loading ? (
                <div style={styles.loadingContainer}>
                    <div className="spinner"></div>
                    <p>Loading logs...</p>
                </div>
            ) : (
                <>
                    <div style={styles.logsContainer}>
                        {logs.length === 0 ? (
                            <div style={styles.emptyState}>
                                <FileText size={48} color="#d1d5db" />
                                <p>No logs found matching the selected filters.</p>
                            </div>
                        ) : (
                            logs.map((log) => (
                                <div key={log._id} style={styles.logCard}>
                                    <div style={styles.logHeader}>
                                        <div style={styles.logMeta}>
                      <span style={styles.entityIcon}>
                        {getEntityIcon(log.entity)}
                      </span>
                                            <span
                                                style={{
                                                    ...styles.actionBadge,
                                                    backgroundColor: getActionColor(log.action),
                                                }}
                                            >
                        {log.action.toUpperCase()}
                      </span>
                                            <span style={styles.entityText}>
                        {log.entity.toUpperCase()}
                      </span>
                                        </div>
                                        <div style={styles.logTimestamp}>
                                            <Calendar size={14} />
                                            <span>{formatDate(log.timestamp)}</span>
                                        </div>
                                    </div>

                                    <div style={styles.logBody}>
                                        <div style={styles.userInfo}>
                                            <User size={14} />
                                            <span>
                        <strong>{log.username}</strong>
                                                {log.entityId && ` • ID: ${log.entityId}`}
                      </span>
                                        </div>

                                        {log.previousValues && Object.keys(log.previousValues).length > 0 && (
                                            <div style={styles.changes}>
                                                <div style={styles.changesLabel}>Previous Values:</div>
                                                <div style={styles.changesContent}>
                                                    {Object.entries(log.previousValues).map(([key, value]) => (
                                                        <div key={key} style={styles.changeItem}>
                                                            <span style={styles.changeKey}>{key}:</span>
                                                            <span style={styles.changeValue}>
                                {typeof value === 'object'
                                    ? JSON.stringify(value)
                                    : String(value)}
                              </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {log.newValues && Object.keys(log.newValues).length > 0 && (
                                            <div style={styles.changes}>
                                                <div style={styles.changesLabel}>New Values:</div>
                                                <div style={styles.changesContent}>
                                                    {Object.entries(log.newValues).map(([key, value]) => (
                                                        <div key={key} style={styles.changeItem}>
                                                            <span style={styles.changeKey}>{key}:</span>
                                                            <span style={styles.changeValue}>
                                {typeof value === 'object'
                                    ? JSON.stringify(value)
                                    : String(value)}
                              </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {log.ipAddress && (
                                            <div style={styles.additionalInfo}>
                                                IP: {log.ipAddress}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {pagination && pagination.pages > 1 && (
                        <div style={styles.pagination}>
                            <button
                                onClick={() => handlePageChange(filters.page - 1)}
                                disabled={filters.page === 1}
                                style={styles.paginationButton}
                            >
                                Previous
                            </button>
                            <span style={styles.paginationInfo}>
                Page {pagination.page} of {pagination.pages} ({pagination.total}{' '}
                                total)
              </span>
                            <button
                                onClick={() => handlePageChange(filters.page + 1)}
                                disabled={filters.page === pagination.pages}
                                style={styles.paginationButton}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

const styles = {
    container: {
        padding: '24px',
        maxWidth: '1400px',
        margin: '0 auto',
    },
    header: {
        marginBottom: '24px',
    },
    title: {
        fontSize: '28px',
        fontWeight: '600',
        color: '#1f2937',
        margin: '0 0 4px 0',
    },
    subtitle: {
        fontSize: '14px',
        color: '#6b7280',
        margin: 0,
    },
    filterSection: {
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '20px',
        marginBottom: '24px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    },
    filterHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '16px',
    },
    filterTitle: {
        fontSize: '16px',
        fontWeight: '500',
        color: '#1f2937',
    },
    filterGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
    },
    filterGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
    },
    filterLabel: {
        fontSize: '13px',
        fontWeight: '500',
        color: '#374151',
    },
    select: {
        padding: '8px 12px',
        border: '1px solid #d1d5db',
        borderRadius: '6px',
        fontSize: '14px',
        outline: 'none',
        backgroundColor: 'white',
    },
    error: {
        padding: '12px',
        backgroundColor: '#fee2e2',
        color: '#dc2626',
        borderRadius: '6px',
        marginBottom: '16px',
    },
    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '60px',
        color: '#6b7280',
    },
    logsContainer: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    emptyState: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '60px',
        backgroundColor: 'white',
        borderRadius: '8px',
        color: '#6b7280',
    },
    logCard: {
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '20px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    },
    logHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px',
        paddingBottom: '12px',
        borderBottom: '1px solid #e5e7eb',
    },
    logMeta: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
    },
    entityIcon: {
        fontSize: '20px',
    },
    actionBadge: {
        padding: '4px 12px',
        borderRadius: '12px',
        fontSize: '11px',
        fontWeight: '600',
        color: 'white',
    },
    entityText: {
        fontSize: '12px',
        fontWeight: '500',
        color: '#6b7280',
    },
    logTimestamp: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '13px',
        color: '#6b7280',
    },
    logBody: {
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
    },
    userInfo: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '14px',
        color: '#374151',
    },
    changes: {
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
    },
    changesLabel: {
        fontSize: '13px',
        fontWeight: '500',
        color: '#6b7280',
    },
    changesContent: {
        backgroundColor: '#f9fafb',
        borderRadius: '6px',
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
    },
    changeItem: {
        display: 'flex',
        gap: '8px',
        fontSize: '13px',
    },
    changeKey: {
        fontWeight: '500',
        color: '#374151',
        minWidth: '120px',
    },
    changeValue: {
        color: '#6b7280',
        wordBreak: 'break-all',
    },
    additionalInfo: {
        fontSize: '12px',
        color: '#9ca3af',
        fontFamily: 'monospace',
    },
    pagination: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '16px',
        marginTop: '24px',
        padding: '16px',
        backgroundColor: 'white',
        borderRadius: '8px',
    },
    paginationButton: {
        padding: '8px 16px',
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '14px',
        cursor: 'pointer',
    },
    paginationInfo: {
        fontSize: '14px',
        color: '#6b7280',
    },
};

export default ChangeLogs;