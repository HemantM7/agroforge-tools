# Farmer Tools Storytelling Website

A modern, full-stack web application for a farmer tool-making business featuring storytelling, product showcase, testimonials, and contact management.

## 🚀 Features

- **Modern React Frontend** with Vite, Tailwind CSS, and Framer Motion
- **Node.js/Express Backend** with MongoDB
- **Responsive Design** with dark/light theme support
- **Interactive Storytelling** with scroll-based animations
- **Product Catalog** with detailed information
- **Customer Testimonials** with map visualization
- **Contact Form** with email notifications
- **Admin Dashboard** for content management
- **Email Integration** with Nodemailer
- **Form Validation** with React Hook Form and Express Validator

## 🛠️ Tech Stack

### Frontend
- React 18 with Vite
- Tailwind CSS for styling
- Framer Motion for animations
- React Router for navigation
- React Query for data fetching
- React Hook Form for form handling
- Leaflet for maps
- Lucide React for icons

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- Nodemailer for emails
- Express Validator for validation
- Helmet for security
- CORS for cross-origin requests

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git

### Clone the Repository
```bash
git clone <repository-url>
cd farmer-tools-storytelling
```

### Install Dependencies
```bash
# Install root dependencies
npm run install-all
```

### Environment Setup

#### Server Environment
Create `server/.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/farmer-tools
CLIENT_URL=http://localhost:3000
JWT_SECRET=your-super-secret-jwt-key-here
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=noreply@farmertools.com
ADMIN_EMAIL=admin@farmertools.com
```

#### Client Environment
Create `client/.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Farmer Tools Co.
VITE_APP_VERSION=1.0.0
```

## 🚀 Running the Application

### Development Mode
```bash
# Run both client and server concurrently
npm run dev

# Or run separately:
npm run client  # Frontend only (http://localhost:3000)
npm run server  # Backend only (http://localhost:5000)
```

### Production Build
```bash
# Build client for production
npm run build
```

## 📁 Project Structure

```
farmer-tools-storytelling/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React contexts
│   │   └── ...
│   ├── public/             # Static assets
│   └── package.json
├── server/                 # Express backend
│   ├── routes/             # API routes
│   ├── models/             # MongoDB models
│   ├── utils/              # Utility functions
│   └── package.json
└── package.json           # Root package.json
```

## 🔧 API Endpoints

### Public Endpoints
- `GET /api/tools` - Get all tools
- `GET /api/stories` - Get all stories
- `GET /api/testimonials` - Get all testimonials
- `POST /api/contact` - Submit contact form
- `GET /api/health` - Health check

### Admin Endpoints (Protected)
- `POST /api/admin/login` - Admin login
- `GET /api/admin/tools` - Get tools (admin)
- `GET /api/admin/stories` - Get stories (admin)
- `GET /api/admin/testimonials` - Get testimonials (admin)
- `GET /api/admin/inquiries` - Get inquiries (admin)

## 🎨 Styling

The project uses Tailwind CSS with custom color scheme:
- **Forest Green**: Primary brand color
- **Golden Yellow**: Accent color
- **Earth Brown**: Secondary color

Custom CSS classes are defined in `client/src/index.css` for consistent styling.

## 📧 Email Configuration

The application uses Nodemailer for sending emails. For development, it uses Ethereal Email for testing. For production, configure your preferred email service (Gmail, SendGrid, etc.).

## 🔒 Security Features

- Helmet for security headers
- Rate limiting
- Input validation and sanitization
- JWT authentication
- CORS configuration
- Environment variable protection

## 🧪 Testing

```bash
# Run client tests
cd client && npm test

# Run server tests
cd server && npm test
```

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🌙 Dark Mode

Built-in dark/light theme support with system preference detection and local storage persistence.

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the client: `cd client && npm run build`
2. Deploy the `dist` folder

### Backend (Heroku/Railway/DigitalOcean)
1. Set environment variables
2. Deploy the `server` folder
3. Ensure MongoDB connection

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@farmertools.com or create an issue in the repository.

## 🔄 Updates

- v1.0.0 - Initial release with core features
- Check the changelog for detailed updates

---

Built with ❤️ for farmers worldwide 🌾