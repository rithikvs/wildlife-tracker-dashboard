# Wildlife Dashboard Status Check

Write-Host "🦁 Wildlife Tracking Dashboard - Status Check" -ForegroundColor Green
Write-Host "=" * 50 -ForegroundColor Green
Write-Host ""

# Check Frontend Server
Write-Host "🌐 Checking Frontend Server (Port 3000)..." -ForegroundColor Yellow
try {
    $frontendResponse = Invoke-WebRequest -Uri "http://localhost:3000" -TimeoutSec 5 -UseBasicParsing
    if ($frontendResponse.StatusCode -eq 200) {
        Write-Host "✅ Frontend Server: RUNNING" -ForegroundColor Green
        Write-Host "   URL: http://localhost:3000" -ForegroundColor Cyan
    }
} catch {
    Write-Host "❌ Frontend Server: NOT RUNNING" -ForegroundColor Red
    Write-Host "   Please start with: npm run dev" -ForegroundColor Yellow
}

Write-Host ""

# Check Backend Server
Write-Host "🔧 Checking Backend Server (Port 5000)..." -ForegroundColor Yellow
try {
    $backendResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/health" -TimeoutSec 5 -UseBasicParsing
    if ($backendResponse.StatusCode -eq 200) {
        Write-Host "✅ Backend Server: RUNNING" -ForegroundColor Green
        Write-Host "   API URL: http://localhost:5000" -ForegroundColor Cyan
    }
} catch {
    Write-Host "❌ Backend Server: NOT RUNNING" -ForegroundColor Red
    Write-Host "   Please start with: cd backend; npm run dev" -ForegroundColor Yellow
}

Write-Host ""

# Check MongoDB Connection
Write-Host "🗄️  Checking MongoDB Connection..." -ForegroundColor Yellow
try {
    $mongoResponse = Invoke-WebRequest -Uri "http://localhost:5000/api/animals/dashboard-stats" -TimeoutSec 5 -UseBasicParsing
    if ($mongoResponse.StatusCode -eq 200) {
        Write-Host "✅ MongoDB: CONNECTED" -ForegroundColor Green
        $stats = $mongoResponse.Content | ConvertFrom-Json
        Write-Host "   Total Animals: $($stats.totalAnimals)" -ForegroundColor Cyan
        Write-Host "   Active Animals: $($stats.activeAnimals)" -ForegroundColor Cyan
    }
} catch {
    Write-Host "❌ MongoDB: CONNECTION ISSUE" -ForegroundColor Red
    Write-Host "   Please ensure MongoDB is running" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "🔐 Demo Login Credentials:" -ForegroundColor Yellow
Write-Host "   Admin: admin@wildlife.com / admin123" -ForegroundColor White
# Researcher login has been removed
Write-Host ""
Write-Host "🚀 Ready to use! Open http://localhost:3000 in your browser" -ForegroundColor Green