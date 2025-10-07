#!/bin/bash

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Store Register Dashboard Setup${NC}"
echo -e "${BLUE}========================================${NC}\n"

# Check if MongoDB is running
echo -e "${YELLOW}[1/7] Checking MongoDB...${NC}"
if brew services list | grep -q "mongodb-community.*started"; then
    echo -e "${GREEN}✓ MongoDB is running${NC}\n"
else
    echo -e "${YELLOW}⚠ MongoDB is not running. Starting MongoDB...${NC}"
    brew services start mongodb-community
    sleep 3
    echo -e "${GREEN}✓ MongoDB started${NC}\n"
fi

# Check Node.js version
echo -e "${YELLOW}[2/7] Checking Node.js version...${NC}"
NODE_VERSION=$(node -v)
echo -e "${GREEN}✓ Node.js version: $NODE_VERSION${NC}\n"

# Install backend dependencies
echo -e "${YELLOW}[3/7] Installing backend dependencies...${NC}"
cd backend
if [ ! -d "node_modules" ]; then
    npm install
    echo -e "${GREEN}✓ Backend dependencies installed${NC}\n"
else
    echo -e "${GREEN}✓ Backend dependencies already installed${NC}\n"
fi

# Create backend .env if it doesn't exist
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}Creating backend .env file...${NC}"
    cat > .env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/store_dashboard
JWT_SECRET=$(openssl rand -base64 32)
NODE_ENV=development
EOF
    echo -e "${GREEN}✓ Backend .env file created${NC}\n"
else
    echo -e "${GREEN}✓ Backend .env file already exists${NC}\n"
fi

cd ..

# Install frontend dependencies
echo -e "${YELLOW}[4/7] Installing frontend dependencies...${NC}"
cd frontend
if [ ! -d "node_modules" ]; then
    npm install
    echo -e "${GREEN}✓ Frontend dependencies installed${NC}\n"
else
    echo -e "${GREEN}✓ Frontend dependencies already installed${NC}\n"
fi
cd ..

# Initialize database
echo -e "${YELLOW}[5/7] Initializing database with sample data...${NC}"
cd backend
node scripts/init-db.js
echo -e "${GREEN}✓ Database initialized${NC}\n"
cd ..

# Display credentials
echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  Setup Complete!${NC}"
echo -e "${BLUE}========================================${NC}\n"

echo -e "${GREEN}Default Login Credentials:${NC}"
echo -e "  ${YELLOW}Admin User:${NC}"
echo -e "    Username: admin"
echo -e "    Password: admin123\n"
echo -e "  ${YELLOW}Viewer User:${NC}"
echo -e "    Username: viewer"
echo -e "    Password: viewer123\n"

# Ask if user wants to start servers
echo -e "${YELLOW}[6/7] Would you like to start the application now? (y/n)${NC}"
read -r START_APP

if [ "$START_APP" = "y" ] || [ "$START_APP" = "Y" ]; then
    echo -e "\n${YELLOW}[7/7] Starting application...${NC}\n"

    # Start backend in background
    echo -e "${GREEN}Starting backend server on port 5000...${NC}"
    cd backend
    npm run dev > ../backend.log 2>&1 &
    BACKEND_PID=$!
    cd ..

    sleep 3

    # Start frontend in background
    echo -e "${GREEN}Starting frontend server on port 5173...${NC}"
    cd frontend
    npm run dev > ../frontend.log 2>&1 &
    FRONTEND_PID=$!
    cd ..

    sleep 5

    echo -e "\n${BLUE}========================================${NC}"
    echo -e "${GREEN}✓ Application is running!${NC}"
    echo -e "${BLUE}========================================${NC}\n"
    echo -e "  Backend:  ${GREEN}http://localhost:5000${NC}"
    echo -e "  Frontend: ${GREEN}http://localhost:5173${NC}\n"
    echo -e "  Backend PID: $BACKEND_PID"
    echo -e "  Frontend PID: $FRONTEND_PID\n"
    echo -e "  Logs:"
    echo -e "    Backend:  ${YELLOW}tail -f backend.log${NC}"
    echo -e "    Frontend: ${YELLOW}tail -f frontend.log${NC}\n"
    echo -e "${YELLOW}To stop the servers:${NC}"
    echo -e "  kill $BACKEND_PID $FRONTEND_PID\n"

    # Open browser
    echo -e "${YELLOW}Opening browser...${NC}"
    sleep 2
    open http://localhost:5173
else
    echo -e "\n${YELLOW}To start the application manually:${NC}"
    echo -e "  Terminal 1: ${GREEN}cd backend && npm run dev${NC}"
    echo -e "  Terminal 2: ${GREEN}cd frontend && npm run dev${NC}\n"
fi

echo -e "${GREEN}Setup complete! Happy coding! 🚀${NC}\n"