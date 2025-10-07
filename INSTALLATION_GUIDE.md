# Store Register Dashboard - Complete Installation Guide

## 📦 Project Structure

```
store-register-dashboard/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Store.js
│   │   ├── StoreStatus.js
│   │   └── ChangeLog.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── stores.js
│   │   ├── users.js
│   │   └── logs.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── roleCheck.js
│   ├── scripts/
│   │   └── init-db.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── StoreTile.jsx
│   │   │   ├── StorePopup.jsx
│   │   │   ├── UserManagement.jsx
│   │   │   ├── ChangeLogs.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Login.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── setup.sh
├── README.md
└── INSTALLATION_GUIDE.md
```

## 🚀 Quick Start (Automated)

### Step 1: Create Project Directory
```bash
mkdir store-register-dashboard
cd store-register-dashboard
```

### Step 2: Copy All Files
Copy all the provided files into the appropriate directories as shown in the structure above.

### Step 3: Run Setup Script
```bash
chmod +x setup.sh
./setup.sh
```

The setup script will:
- Check if MongoDB is running
- Install all dependencies
- Create environment variables
- Initialize the database with sample data
- Optionally start both servers

## 📝 Manual Installation

### Prerequisites
- Node.js v24.7.0
- npm v11.5.1
- MongoDB v8.2.0
- macOS with Homebrew

### Step 1: Start MongoDB
```bash
# Check MongoDB status
brew services list | grep mongodb

# Start MongoDB if not running
brew services start mongodb-community

# Verify connection
mongosh --eval "db.version()"
```

### Step 2: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/store_dashboard
JWT_SECRET=$(openssl rand -base64 32)
NODE_ENV=development
EOF

# Initialize database with sample data
node scripts/init-db.js

# Start backend server
npm run dev
```

Backend will run on: http://localhost:5000

### Step 3: Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm run dev
```

Frontend will run on: http://localhost:5173

## 🔐 Default Credentials

### Admin User (Full Access)
- **Username:** admin
- **Password:** admin123
- **Permissions:** Full CRUD access

### Viewer User (Read-Only)
- **Username:** viewer
- **Password:** viewer123
- **Permissions:** Read-only access

## 🛠️ Running in IntelliJ IDEA

### Method 1: Using Terminal
1. Open IntelliJ IDEA
2. Open the `store-register-dashboard` folder
3. Open Terminal (View → Tool Windows → Terminal)
4. Run the setup script:
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

### Method 2: Using Run Configurations

#### Backend Configuration:
1. Go to Run → Edit Configurations
2. Click + → npm
3. Name: "Backend Server"
4. Package.json: `backend/package.json`
5. Command: `run`
6. Scripts: `dev`
7. Click OK

#### Frontend Configuration:
1. Go to Run → Edit Configurations
2. Click + → npm
3. Name: "Frontend Server"
4. Package.json: `frontend/package.json`
5. Command: `run`
6. Scripts: `dev`
7. Click OK

#### Running Both:
1. Start "Backend Server" configuration
2. Wait for backend to start (watch for "Server running" message)
3. Start "Frontend Server" configuration
4. Browser will open automatically at http://localhost:5173

## 📋 File-by-File Setup Instructions

### Backend Files

#### 1. backend/package.json
Create file and copy the provided package.json content.

#### 2. backend/.env
```bash
PORT=5000
MONGODB_URI=mongodb://localhost:27017/store_dashboard
JWT_SECRET=your-super-secret-jwt-key-change-this
NODE_ENV=development
```

#### 3. backend/server.js
Copy the provided server.js content.

#### 4. backend/config/db.js
Copy the provided db.js content.

#### 5. Models (backend/models/)
- User.js
- Store.js
- StoreStatus.js
- ChangeLog.js

#### 6. Middleware (backend/middleware/)
- auth.js
- roleCheck.js

#### 7. Routes (backend/routes/)
- auth.js
- stores.js
- users.js
- logs.js

#### 8. Scripts (backend/scripts/)
- init-db.js

### Frontend Files

#### 1. frontend/package.json
Copy the provided package.json content.

#### 2. frontend/vite.config.js
Copy the provided vite.config.js content.

#### 3. frontend/index.html
Copy the provided index.html content.

#### 4. frontend/src/main.jsx
Copy the provided main.jsx content.

#### 5. frontend/src/index.css
Copy the provided index.css content.

#### 6. frontend/src/App.jsx
Copy the provided App.jsx content.

#### 7. Services (frontend/src/services/)
- api.js

#### 8. Context (frontend/src/context/)
- AuthContext.jsx

#### 9. Components (frontend/src/components/)
- Login.jsx
- Sidebar.jsx
- Dashboard.jsx
- StoreTile.jsx
- StorePopup.jsx
- UserManagement.jsx
- ChangeLogs.jsx

## 🧪 Testing the Installation

### 1. Test Backend API
```bash
# Health check
curl http://localhost:5000/api/health

# Test login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### 2. Test Frontend
1. Open browser to http://localhost:5173
2. Login with admin credentials
3. Verify all pages load:
    - Dashboard (/)
    - User Management (/users)
    - Change Logs (/logs)

## 🐛 Troubleshooting

### MongoDB Issues

#### MongoDB not starting:
```bash
# Check status
brew services list

# Restart MongoDB
brew services restart mongodb-community

# Check logs
tail -f /opt/homebrew/var/log/mongodb/mongo.log
```

#### Connection refused:
```bash
# Verify MongoDB is listening
lsof -i :27017

# Test connection
mongosh
```

### Port Conflicts

#### Port 5000 already in use:
```bash
# Find and kill process
lsof -ti:5000 | xargs kill -9
```

#### Port 5173 already in use:
```bash
# Find and kill process
lsof -ti:5173 | xargs kill -9
```

### Dependency Issues

#### Backend dependencies:
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

#### Frontend dependencies:
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Database Issues

#### Reset database:
```bash
cd backend
node scripts/init-db.js
```

#### Manual database reset:
```bash
mongosh
use store_dashboard
db.dropDatabase()
exit
```
Then run `node scripts/init-db.js` again.

## 📊 Sample Data

The initialization script creates:

### Users:
- **admin** (admin@store.com) - Admin role
- **viewer** (viewer@store.com) - Viewer role

### Stores:
- 8 sample stores across different US cities
- Various environments (production, staging, development)
- Mix of active and inactive stores

### Store Statuses:
- Random status for each store (online, offline, maintenance, error)
- Random register counts
- Simulated heartbeat timestamps

## 🔄 Development Workflow

### Making Changes

#### Backend Changes:
1. Edit files in `backend/` directory
2. Server will auto-restart (nodemon)
3. Test changes at http://localhost:5000/api

#### Frontend Changes:
1. Edit files in `frontend/src/` directory
2. Hot reload will update browser automatically
3. View at http://localhost:5173

### Adding New Features

#### Add a new API endpoint:
1. Create route in `backend/routes/`
2. Add to `server.js`
3. Test with curl or Postman

#### Add a new page:
1. Create component in `frontend/src/components/`
2. Add route in `App.jsx`
3. Add navigation in `Sidebar.jsx`

## 📦 Building for Production

### Backend:
```bash
cd backend
npm start
```

### Frontend:
```bash
cd frontend
npm run build
```

Build output will be in `frontend/dist/`

## 🔒 Security Notes

### For Production:

1. **Change JWT Secret:**
   ```bash
   openssl rand -base64 32
   ```
   Update in `.env`

2. **Use Environment Variables:**
    - Never commit `.env` files
    - Use production MongoDB URI
    - Set `NODE_ENV=production`

3. **Enable CORS properly:**
    - Configure allowed origins in backend
    - Don't use `*` for CORS in production

4. **Change Default Passwords:**
    - Update admin and viewer passwords
    - Implement password complexity requirements

## 📚 Additional Resources

### API Documentation:
- All endpoints documented in README.md
- Use Postman collection (can be created)

### Database Schema:
- User: username, email, password, role
- Store: storeId, storeName, location, locale, environment
- StoreStatus: storeId, status, registerCount, activeRegisters
- ChangeLog: action, entity, userId, changes

## 💡 Tips for Development

### IntelliJ Terminal Tips:
```bash
# Split terminal horizontally
# Use Alt+F12 to toggle terminal

# Run backend in one split
cd backend && npm run dev

# Run frontend in another split
cd frontend && npm run dev
```

### Useful MongoDB Commands:
```bash
# Connect to database
mongosh store_dashboard

# View collections
show collections

# Query stores
db.stores_list.find().pretty()

# Query users
db.users.find().pretty()

# Query logs
db.change_logs.find().sort({timestamp: -1}).limit(10).pretty()
```

### Git Setup (Optional):
```bash
# Initialize git
git init

# Create .gitignore
cat > .gitignore << EOF
node_modules/
.env
.DS_Store
dist/
*.log
EOF

# Initial commit
git add .
git commit -m "Initial commit: Store Register Dashboard"
```

## 🎯 Next Steps

After installation, you can:

1. **Customize Store Attributes:**
    - Modify `Store.js` model
    - Update forms in frontend

2. **Add Real-time Updates:**
    - Implement WebSocket with Socket.io
    - Auto-refresh dashboard

3. **Add Data Visualization:**
    - Use recharts for graphs
    - Create analytics dashboard

4. **Implement Notifications:**
    - Email alerts for status changes
    - In-app notifications

5. **Add Export Features:**
    - Export logs to CSV
    - Generate PDF reports

## ⚡ Performance Optimization

### Backend:
- Add Redis for caching
- Implement pagination on all endpoints
- Add database indexes

### Frontend:
- Use React.memo for components
- Implement virtual scrolling for logs
- Add loading skeletons

## 🤝 Support

If you encounter issues:
1. Check the troubleshooting section
2. Verify all dependencies are installed
3. Check MongoDB is running
4. Review console logs for errors
5. Ensure ports are not in use

---

**Happy Coding! 🚀**