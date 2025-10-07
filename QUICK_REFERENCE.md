# Quick Reference Card

## 🚀 One-Command Setup
```bash
chmod +x setup.sh && ./setup.sh
```

## 🔑 Default Credentials
| User   | Password  | Role   |
|--------|-----------|--------|
| admin  | admin123  | Admin  |
| viewer | viewer123 | Viewer |

## 🌐 URLs
| Service  | URL                      |
|----------|--------------------------|
| Frontend | http://localhost:5173    |
| Backend  | http://localhost:5000    |
| API      | http://localhost:5000/api|

## 📂 Project Commands

### Backend (Port 5000)
```bash
cd backend
npm install          # Install dependencies
npm run dev          # Start dev server
npm start            # Start production server
node scripts/init-db.js  # Reset database
```

### Frontend (Port 5173)
```bash
cd frontend
npm install          # Install dependencies
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

## 🗄️ MongoDB Commands
```bash
# Start/Stop
brew services start mongodb-community
brew services stop mongodb-community
brew services restart mongodb-community

# Connect
mongosh store_dashboard

# Quick queries
db.users.find().pretty()
db.stores_list.find().pretty()
db.current_status.find().pretty()
db.change_logs.find().sort({timestamp:-1}).limit(10).pretty()

# Reset database
db.dropDatabase()
```

## 🔧 Troubleshooting

### Kill Port Processes
```bash
lsof -ti:5000 | xargs kill -9  # Backend
lsof -ti:5173 | xargs kill -9  # Frontend
lsof -ti:27017 | xargs kill -9 # MongoDB
```

### Reset Dependencies
```bash
# Backend
cd backend && rm -rf node_modules package-lock.json && npm install

# Frontend
cd frontend && rm -rf node_modules package-lock.json && npm install
```

### Check MongoDB Status
```bash
brew services list | grep mongodb
mongosh --eval "db.version()"
tail -f /opt/homebrew/var/log/mongodb/mongo.log
```

## 📡 API Endpoints Quick Reference

### Authentication
```bash
POST   /api/auth/login       # Login
POST   /api/auth/register    # Register (admin only)
GET    /api/auth/me          # Get current user
POST   /api/auth/logout      # Logout
```

### Stores
```bash
GET    /api/stores           # List all stores
GET    /api/stores/filters   # Get filter options
GET    /api/stores/:id       # Get store details
GET    /api/stores/:id/status # Get store status
POST   /api/stores           # Create store (admin)
PUT    /api/stores/:id       # Update store (admin)
DELETE /api/stores/:id       # Delete store (admin)
POST   /api/stores/:id/status # Update status (admin)
```

### Users
```bash
GET    /api/users            # List all users (admin)
GET    /api/users/:id        # Get user (admin)
POST   /api/users            # Create user (admin)
PUT    /api/users/:id        # Update user (admin)
DELETE /api/users/:id        # Delete user (admin)
```

### Logs
```bash
GET    /api/logs             # List change logs
GET    /api/logs/stats       # Get log statistics
GET    /api/logs/:id         # Get log details
```

## 🧪 Testing Commands

### Test Backend Health
```bash
curl http://localhost:5000/api/health
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### Test Get Stores (with auth)
```bash
TOKEN="your-jwt-token-here"
curl -H "Authorization: Bearer $TOKEN" \
  http://localhost:5000/api/stores
```

## 📊 Project Structure Overview
```
store-register-dashboard/
├── backend/           # Node.js + Express API
│   ├── config/       # Database configuration
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API endpoints
│   ├── middleware/   # Auth & validation
│   ├── scripts/      # Utility scripts
│   └── server.js     # Entry point
├── frontend/         # React + Vite app
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── context/     # React context
│   │   ├── services/    # API services
│   │   └── App.jsx      # Main app
│   └── vite.config.js
└── setup.sh          # Automated setup script
```

## 🎨 Component Overview

### Frontend Components
- **Login.jsx** - Login page
- **Sidebar.jsx** - Navigation sidebar
- **Dashboard.jsx** - Main dashboard with filters
- **StoreTile.jsx** - Store status card
- **StorePopup.jsx** - Store details modal
- **UserManagement.jsx** - User CRUD interface (admin)
- **ChangeLogs.jsx** - Audit log viewer

### Backend Models
- **User** - User authentication & roles
- **Store** - Store information
- **StoreStatus** - Real-time store status
- **ChangeLog** - Audit trail

## 🔐 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/store_dashboard
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

## 🐛 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| MongoDB not starting | `brew services restart mongodb-community` |
| Port already in use | `lsof -ti:PORT \| xargs kill -9` |
| Cannot connect to DB | Check MongoDB logs, verify URI |
| JWT token expired | Login again |
| CORS errors | Check backend CORS config |
| Build fails | Clear node_modules, reinstall |

## 📝 Git Commands (Optional)
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## 🎯 Quick Feature Checklist
- [x] User authentication (JWT)
- [x] Role-based access control (admin/viewer)
- [x] Store management
- [x] Store status tracking
- [x] User management (CRUD)
- [x] Change logs/audit trail
- [x] Filters and search
- [x] Responsive design
- [ ] Real-time updates (WebSocket)
- [ ] Data export (CSV/PDF)
- [ ] Email notifications
- [ ] Advanced analytics

## 💻 IDE Setup (IntelliJ)

### Terminal Split View
1. Open Terminal (Alt+F12)
2. Split terminal (right-click → Split)
3. Run backend in one split
4. Run frontend in other split

### Run Configurations
1. Create npm run config for backend
2. Create npm run config for frontend
3. Use compound run configuration to start both

## 📱 Browser DevTools
- **React DevTools** - Debug React components
- **Network Tab** - Monitor API calls
- **Console** - View errors and logs
- **Application Tab** - Check localStorage (JWT token)

## 🚦 Status Indicators
| Status | Color | Meaning |
|--------|-------|---------|
| Online | Green | Operational |
| Offline | Gray | Not running |
| Maintenance | Orange | Under maintenance |
| Error | Red | System error |

## 📞 Support Checklist
Before asking for help:
- [ ] MongoDB is running
- [ ] Correct Node.js version (24.7.0)
- [ ] Dependencies installed (npm install)
- [ ] .env file exists and configured
- [ ] Ports 5000, 5173, 27017 are free
- [ ] Database initialized (init-db.js)
- [ ] Check console logs for errors
- [ ] Try browser incognito mode

---
**Need help? Check INSTALLATION_GUIDE.md for detailed instructions**