# Quick Setup Guide

## Prerequisites
1. **Node.js** (v16 or higher) - Download from https://nodejs.org/
2. **MongoDB** - Download from https://www.mongodb.com/try/download/community
3. **Git** (optional) - For version control

## Quick Start

### Option 1: Using Startup Scripts (Recommended)

1. **Install MongoDB and start it**:
   ```bash
   # Windows (if MongoDB is installed as service)
   net start MongoDB
   
   # Or manually
   mongod --dbpath "C:\data\db"
   ```

2. **Run the startup script**:
   ```bash
   # For Windows Command Prompt
   start.bat
   
   # For PowerShell
   .\start.ps1
   ```

### Option 2: Manual Setup

1. **Install Frontend Dependencies**:
   ```bash
   npm install
   ```

2. **Install Backend Dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Start MongoDB** (make sure it's running on default port 27017)

4. **Start Backend Server**:
   ```bash
   cd backend
   npm run dev
   ```

5. **Start Frontend Server** (in a new terminal):
   ```bash
   npm run dev
   ```

## Access the Application

- **Frontend**: http://localhost:3001
- **Backend API**: http://localhost:5000

## Demo Login Credentials

### Admin Access (Full permissions)
- **Email**: admin@wildlife.com
- **Password**: admin123

<!-- Researcher access has been removed -->

## Features Available

### Public Access (No login required)
- View wildlife tracking dashboard
- See animal locations on map
- View population statistics
- Contact form

### Admin Access (Login required)
- All public features
- Add/edit/delete animals
- Manage tracking data
- View contact messages
- Export data
- Real-time updates

## Troubleshooting

### MongoDB Connection Issues
- Make sure MongoDB is running on port 27017
- Check if the database path exists
- Verify MongoDB service is started

### Port Already in Use
- Frontend (3001): Change port in vite.config.js
- Backend (5000): Change PORT in backend/.env

### Dependencies Issues
- Delete node_modules and package-lock.json
- Run `npm install` again

### Database Seeding (Optional)
To populate with sample data:
```bash
cd backend
npm run seed
```

## Project Structure
```
wildlife-dashboard/
├── src/                 # Frontend React code
├── public/             # Static assets
├── backend/            # Backend Node.js code
├── package.json        # Frontend dependencies
├── vite.config.js      # Vite configuration
└── README.md          # Detailed documentation
```

## Need Help?
- Check the main README.md for detailed documentation
- Review the API endpoints in the backend routes
- Check browser console for frontend errors
- Check terminal output for backend errors