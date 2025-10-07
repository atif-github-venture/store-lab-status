import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, FileText, LogOut, Store } from 'lucide-react';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout, isAdmin } = useAuth();

    const menuItems = [
        { path: '/', icon: LayoutDashboard, label: 'Dashboard', requireAdmin: false },
        { path: '/users', icon: Users, label: 'User Management', requireAdmin: true },
        { path: '/logs', icon: FileText, label: 'Change Logs', requireAdmin: false },
    ];

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const filteredMenuItems = menuItems.filter(
        item => !item.requireAdmin || isAdmin()
    );

    return (
        <div style={styles.sidebar}>
            <div style={styles.header}>
                <Store size={32} color="#3b82f6" />
                <h2 style={styles.title}>Store Dashboard</h2>
            </div>

            <div style={styles.userInfo}>
                <div style={styles.userAvatar}>
                    {user?.username?.charAt(0).toUpperCase()}
                </div>
                <div>
                    <div style={styles.username}>{user?.username}</div>
                    <div style={styles.userRole}>{user?.role}</div>
                </div>
            </div>

            <nav style={styles.nav}>
                {filteredMenuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;

                    return (
                        <button
                            key={item.path}
                            onClick={() => navigate(item.path)}
                            style={{
                                ...styles.navItem,
                                ...(isActive ? styles.navItemActive : {}),
                            }}
                        >
                            <Icon size={20} />
                            <span>{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            <button onClick={handleLogout} style={styles.logoutButton}>
                <LogOut size={20} />
                <span>Logout</span>
            </button>
        </div>
    );
};

const styles = {
    sidebar: {
        width: '260px',
        backgroundColor: '#1f2937',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
    },
    header: {
        padding: '24px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        borderBottom: '1px solid #374151',
    },
    title: {
        fontSize: '18px',
        fontWeight: '600',
        margin: 0,
    },
    userInfo: {
        padding: '20px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        borderBottom: '1px solid #374151',
    },
    userAvatar: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        backgroundColor: '#3b82f6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        fontWeight: '600',
    },
    username: {
        fontSize: '14px',
        fontWeight: '500',
    },
    userRole: {
        fontSize: '12px',
        color: '#9ca3af',
        textTransform: 'capitalize',
    },
    nav: {
        flex: 1,
        padding: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
    },
    navItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        backgroundColor: 'transparent',
        border: 'none',
        color: '#d1d5db',
        fontSize: '14px',
        cursor: 'pointer',
        borderRadius: '6px',
        transition: 'all 0.2s',
        textAlign: 'left',
    },
    navItemActive: {
        backgroundColor: '#374151',
        color: 'white',
    },
    logoutButton: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '16px 24px',
        backgroundColor: 'transparent',
        border: 'none',
        borderTop: '1px solid #374151',
        color: '#d1d5db',
        fontSize: '14px',
        cursor: 'pointer',
        transition: 'background-color 0.2s',
    },
};

export default Sidebar;