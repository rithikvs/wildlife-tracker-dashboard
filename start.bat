@echo off
echo Starting Wildlife Tracking Dashboard...
echo.

echo Starting MongoDB (make sure MongoDB is installed and running)
echo.

echo Starting Backend Server...
start "Backend Server" cmd /k "cd backend && npm run dev"

timeout /t 5 /nobreak > nul

echo Starting Frontend Development Server...
start "Frontend Server" cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Frontend: http://localhost:3000
echo Backend API: http://localhost:5000
echo.
echo Demo Login Credentials:
echo Admin: admin@wildlife.com / admin123
rem Researcher login has been removed
echo.
pause