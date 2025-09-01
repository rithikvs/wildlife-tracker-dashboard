# Wildlife Tracking Dashboard

A comprehensive real-time wildlife tracking dashboard built with React, Vite, Node.js, and MongoDB. This application provides monitoring and management capabilities for wildlife conservation efforts.

## Features

### Frontend (React + Vite)
- **Real-time Dashboard**: Live tracking of wildlife with interactive maps
- **Authentication System**: Secure login for admin access
- **Interactive Maps**: Leaflet-based mapping with animal location tracking
- **Data Visualization**: Charts and graphs showing population and health statistics
- **Responsive Design**: Mobile-friendly interface
- **Real-time Updates**: Socket.IO integration for live data updates

### Backend (Node.js + MongoDB)
- **RESTful API**: Complete CRUD operations for animals and users
- **Authentication & Authorization**: JWT-based auth with role-based access
- **Real-time Communication**: Socket.IO for live updates
- **Data Models**: Comprehensive schemas for animals, users, and contacts
- **Security**: Helmet, rate limiting, and input validation

## Pages

1. **Home**: Dashboard with live animal tracking, statistics, and recent activity
2. **About**: Information about the wildlife tracking mission and team
3. **Contact**: Contact form with admin management system
4. **Login**: Secure authentication with admin demo credentials
5. **Admin**: Complete animal management system (admin only)

## Tech Stack

### Frontend
- React 18
- Vite
- React Router DOM
- Axios for API calls
- Socket.IO Client
- Recharts for data visualization
- React Leaflet for maps
- Lucide React for icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Socket.IO for real-time updates
- bcryptjs for password hashing
- Helmet for security
- Morgan for logging

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Git

### 1. Clone and Install Frontend Dependencies
```bash
cd wildlife-dashboard
npm install
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Environment Setup
Create a `.env` file in the backend directory with:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/wildlife_tracker
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=30d
ADMIN_EMAIL=admin@wildlife.com
ADMIN_PASSWORD=admin123
ADMIN_NAME=System Administrator
```

### 4. Start MongoDB
Make sure MongoDB is running on your system.

### 5. Start the Backend Server
```bash
cd backend
npm run dev
```

### 6. Seed the Database (Optional)
```bash
cd backend
npm run seed
```

### 7. Start the Frontend Development Server
```bash
cd wildlife-dashboard
npm run dev
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Demo Credentials

### Admin Access
- Email: `admin@wildlife.com`
- Password: `admin123`

<!-- Researcher access has been removed -->

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Animals
- `GET /api/animals` - Get all animals
- `GET /api/animals/:id` - Get single animal
- `POST /api/animals` - Create animal (Admin only)
- `PUT /api/animals/:id` - Update animal (Admin only)
- `DELETE /api/animals/:id` - Delete animal (Admin only)
- `GET /api/animals/stats` - Get statistics
- `PUT /api/animals/:id/location` - Update location

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (Admin)
- `PUT /api/contact/:id` - Update message status (Admin)

## Real-time Features

The application includes real-time updates using Socket.IO:
- Live animal location updates
- New animal additions
- Alert notifications
- Dashboard statistics updates

## Security Features

- JWT-based authentication
- Role-based access control
- Password hashing with bcrypt
- Rate limiting
- Input validation
- CORS protection
- Security headers with Helmet

## Database Schema

### User Model
- Name, email, password
- Role (admin, viewer)
- Activity tracking

### Animal Model
- Basic info (name, species, tracking ID)
- Location with history
- Health and status tracking
- Alert system
- Comprehensive metadata

### Contact Model
- Contact form submissions
- Status tracking
- Admin response system

## Development

### Frontend Development
```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
```

### Backend Development
```bash
npm run dev    # Start with nodemon
npm start      # Start production server
npm run seed   # Seed database with sample data
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email contact@wildlifetracker.com or create an issue in the repository.