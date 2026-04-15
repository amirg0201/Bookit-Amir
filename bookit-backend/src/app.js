const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middlewares/errorHandler');
const authRoutes = require('./routes/authRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const requireAuth = require('./middlewares/requireAuth');

// Load env vars
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware to parse JSON && CORS
app.use(cors());
app.use(express.json());

// Main Routes
// Configuración de rutas públicas vs privadas
const publicRoutes = ['/api/auth/login', '/api/auth/register'];

app.use((req, res, next) => {
  if (publicRoutes.includes(req.path)) {
    return next(); // Permitir acceso público a esta ruta
  }
  return requireAuth(req, res, next); // Proteger el resto de las rutas
});

app.use('/api/auth', authRoutes);
app.use('/api/appointments', appointmentRoutes);

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
