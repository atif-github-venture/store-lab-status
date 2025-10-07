# Store Register Dashboard - Claude

A full-stack MERN application for managing and monitoring store registers with real-time status tracking.

## 🚀 Tech Stack

- **Frontend**: React + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB (Local)
- **Authentication**: JWT with role-based access control

## 📋 Prerequisites

- Node.js v24.7.0
- npm v11.5.1
- MongoDB v8.2.0 (running via Homebrew)
- macOS environment

## 🛠️ Quick Setup

### Option 1: Automated Setup (Recommended)

```bash
# Make the setup script executable
chmod +x setup.sh

# Run the setup script
./setup.sh
```

This script will:
1. Install all dependencies for both frontend and backend
2. Set up environment variables
3. Initialize MongoDB with sample data
4. Start both servers

### Option 2: Manual Setup

#### 1. Start MongoDB
```bash
brew services start mongodb-community
```

#### 2. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

#### 3. Configure Environment Variables

Create `backend/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/store_dashboard
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

#### 4. Initialize Database

```bash
cd backend
node scripts/init-db.js
```

#### 5. Start Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## 🔐 Default Credentials

### Admin User (Full Access)
- **Username**: admin
- **Password**: admin123

### Viewer User (Read-Only)
- **Username**: viewer
- **Password**: viewer123

## 📁 Project Structure

```
store-register-dashboard/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── models/
│   │   ├── User.js               # User model
│   │   ├── Store.js              # Store model
│   │   ├── StoreStatus.js        # Store status model
│   │   └── ChangeLog.js          # Change log model
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   ├── stores.js             # Store management routes
│   │   ├── users.js              # User management routes
│   │   └── logs.js               # Change logs routes
│   ├── middleware/
│   │   ├── auth.js               # JWT authentication
│   │   └── roleCheck.js          # Role-based access control
│   ├── scripts/
│   │   └── init-db.js            # Database initialization
│   ├── server.js                 # Express app entry point
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx       # Navigation sidebar
│   │   │   ├── Dashboard.jsx     # Main dashboard view
│   │   │   ├── StoreTile.jsx     # Store status tile
│   │   │   ├── StorePopup.jsx    # Store details popup
│   │   │   ├── UserManagement.jsx # User CRUD interface
│   │   │   ├── ChangeLogs.jsx    # Audit logs view
│   │   │   └── Login.jsx         # Login page
│   │   ├── services/
│   │   │   └── api.js            # API service layer
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Authentication context
│   │   ├── App.jsx               # Main app component
│   │   ├── main.jsx              # React entry point
│   │   └── index.css             # Global styles
│   ├── package.json
│   └── vite.config.js
│
├── setup.sh                       # Automated setup script
└── README.md                      # This file
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Register new user (admin only)
- `GET /api/auth/me` - Get current user

### Stores
- `GET /api/stores` - Get all stores (with filters)
- `GET /api/stores/:id` - Get store by ID
- `POST /api/stores` - Create store (admin only)
- `PUT /api/stores/:id` - Update store (admin only)
- `DELETE /api/stores/:id` - Delete store (admin only)

### Store Status
- `GET /api/stores/:id/status` - Get latest status for store
- `POST /api/stores/:id/status` - Update store status (admin only)

### Users
- `GET /api/users` - Get all users (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

### Change Logs
- `GET /api/logs` - Get all change logs
- `POST /api/logs` - Create change log (auto-generated)

## 🎨 Features

### Dashboard
- Filter stores by location, locale, and environment
- Tile-based status display
- Click on tile to view detailed store information
- Real-time status updates

### User Management (Admin Only)
- Create, read, update, delete users
- Role assignment (admin/viewer)
- User activity tracking

### Change Logs
- Audit trail of all changes
- Filter by date, user, and action type
- Detailed change history

### Authentication
- JWT-based authentication
- Role-based access control
- Protected routes

## 🔧 Development

### Backend Development
```bash
cd backend
npm run dev  # Starts server with nodemon on port 5000
```

### Frontend Development
```bash
cd frontend
npm run dev  # Starts Vite dev server on port 5173
```

### Database Management
```bash
# Connect to MongoDB
mongosh store_dashboard

# View collections
show collections

# Query stores
db.stores_list.find().pretty()

# Query users
db.users.find().pretty()
```

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/store_dashboard
JWT_SECRET=your-jwt-secret-key
NODE_ENV=development
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
brew services list | grep mongodb

# Restart MongoDB
brew services restart mongodb-community

# Check MongoDB logs
tail -f /opt/homebrew/var/log/mongodb/mongo.log
```

### Port Already in Use
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### Clear Node Modules
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

## 🚀 Deployment

### Build Frontend
```bash
cd frontend
npm run build
```

### Production Environment Variables
Update `.env` with production values:
- Use strong JWT_SECRET
- Use production MongoDB URI
- Set NODE_ENV=production

## 📄 License

MIT

## 👥 Support

For issues or questions, please create an issue in the project repository.

## 🔄 Next Steps

1. Customize store attributes in models
2. Add more filter options
3. Implement real-time WebSocket updates
4. Add data visualization charts
5. Implement export functionality
6. Add email notifications