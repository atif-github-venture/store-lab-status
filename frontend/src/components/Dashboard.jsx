import { useState, useEffect } from 'react';
import { storeAPI } from '../services/api';
import StoreTile from './StoreTile';
import StorePopup from './StorePopup';
import { Filter, RefreshCw } from 'lucide-react';

const Dashboard = () => {
    const [stores, setStores] = useState([]);
    const [filters, setFilters] = useState({});
    const [selectedFilters, setSelectedFilters] = useState({
        location: '',
        locale: '',
        environment: '',
    });
    const [selectedStore, setSelectedStore] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        loadFilters();
        loadStores();
    }, []);

    const loadFilters = async () => {
        try {
            const response = await storeAPI.getFilters();
            setFilters(response.data);
        } catch (err) {
            console.error('Failed to load filters:', err);
        }
    };

    const loadStores = async (filterParams = {}) => {
        setLoading(true);
        setError('');
        try {
            const response = await storeAPI.getAll(filterParams);
            setStores(response.data.stores);
        } catch (err) {
            setError('Failed to load stores. Please try again.');
            console.error('Failed to load stores:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (filterName, value) => {
        const newFilters = { ...selectedFilters, [filterName]: value };
        setSelectedFilters(newFilters);

        // Only apply filters that have values
        const activeFilters = {};
        Object.keys(newFilters).forEach(key => {
            if (newFilters[key]) {
                activeFilters[key] = newFilters[key];
            }
        });

        loadStores(activeFilters);
    };

    const handleReset = () => {
        setSelectedFilters({
            location: '',
            locale: '',
            environment: '',
        });
        loadStores();
    };

    const handleTileClick = (store) => {
        setSelectedStore(store);
    };

    const handleClosePopup = () => {
        setSelectedStore(null);
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <div>
                    <h1 style={styles.title}>Store Dashboard</h1>
                    <p style={styles.subtitle}>Monitor and manage store registers</p>
                </div>
                <button onClick={() => loadStores(selectedFilters)} style={styles.refreshButton}>
                    <RefreshCw size={18} />
                    <span>Refresh</span>
                </button>
            </div>

            <div style={styles.filterSection}>
                <div style={styles.filterHeader}>
                    <Filter size={18} />
                    <span style={styles.filterTitle}>Filters</span>
                </div>
                <div style={styles.filterGrid}>
                    <div style={styles.filterGroup}>
                        <label style={styles.filterLabel}>Location</label>
                        <select
                            value={selectedFilters.location}
                            onChange={(e) => handleFilterChange('location', e.target.value)}
                            style={styles.select}
                        >
                            <option value="">All Locations</option>
                            {filters.locations?.map(loc => (
                                <option key={loc} value={loc}>{loc}</option>
                            ))}
                        </select>
                    </div>

                    <div style={styles.filterGroup}>
                        <label style={styles.filterLabel}>Locale</label>
                        <select
                            value={selectedFilters.locale}
                            onChange={(e) => handleFilterChange('locale', e.target.value)}
                            style={styles.select}
                        >
                            <option value="">All Locales</option>
                            {filters.locales?.map(locale => (
                                <option key={locale} value={locale}>{locale}</option>
                            ))}
                        </select>
                    </div>

                    <div style={styles.filterGroup}>
                        <label style={styles.filterLabel}>Environment</label>
                        <select
                            value={selectedFilters.environment}
                            onChange={(e) => handleFilterChange('environment', e.target.value)}
                            style={styles.select}
                        >
                            <option value="">All Environments</option>
                            {filters.environments?.map(env => (
                                <option key={env} value={env}>{env}</option>
                            ))}
                        </select>
                    </div>

                    <div style={styles.filterGroup}>
                        <label style={styles.filterLabel}>&nbsp;</label>
                        <button onClick={handleReset} style={styles.resetButton}>
                            Reset Filters
                        </button>
                    </div>
                </div>
            </div>

            {error && (
                <div style={styles.error}>{error}</div>
            )}

            {loading ? (
                <div style={styles.loadingContainer}>
                    <div className="spinner"></div>
                    <p>Loading stores...</p>
                </div>
            ) : (
                <>
                    <div style={styles.storesHeader}>
                        <h2 style={styles.storesTitle}>Stores ({stores.length})</h2>
                    </div>

                    {stores.length === 0 ? (
                        <div style={styles.emptyState}>
                            <p>No stores found matching the selected filters.</p>
                        </div>
                    ) : (
                        <div style={styles.storesGrid}>
                            {stores.map(store => (
                                <StoreTile
                                    key={store._id}
                                    store={store}
                                    onClick={() => handleTileClick(store)}
                                />
                            ))}
                        </div>
                    )}
                </>
            )}

            {selectedStore && (
                <StorePopup
                    store={selectedStore}
                    onClose={handleClosePopup}
                />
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
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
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
    refreshButton: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 16px',
        backgroundColor: '#3b82f6',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'background-color 0.2s',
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
        cursor: 'pointer',
    },
    resetButton: {
        padding: '8px 12px',
        backgroundColor: '#6b7280',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        fontSize: '14px',
        cursor: 'pointer',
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
        justifyContent: 'center',
        padding: '60px 20px',
        color: '#6b7280',
    },
    storesHeader: {
        marginBottom: '16px',
    },
    storesTitle: {
        fontSize: '18px',
        fontWeight: '600',
        color: '#1f2937',
        margin: 0,
    },
    emptyState: {
        textAlign: 'center',
        padding: '60px 20px',
        color: '#6b7280',
        backgroundColor: 'white',
        borderRadius: '8px',
    },
    storesGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '16px',
    },
};

export default Dashboard;