# 📅 Bookit

Sistema de gestión de citas con autenticación segura, construido con un stack moderno **Node.js + React**.

---

## 🗂 Estructura del proyecto

```
Bookit-Amir/
├── bookit-backend/   # API REST con Node.js + Express + MongoDB
└── bookit-frontend/  # SPA con React + Vite
```

---

## 🛠 Stack tecnológico

### Backend
| Tecnología | Uso |
|---|---|
| Node.js + Express | Servidor HTTP y enrutamiento |
| MongoDB + Mongoose | Base de datos y ODM |
| JSON Web Tokens (JWT) | Autenticación stateless |
| bcryptjs | Hash de contraseñas |
| dotenv | Variables de entorno |
| nodemon | Hot-reload en desarrollo |

### Frontend
| Tecnología | Uso |
|---|---|
| React 18 | Interfaz de usuario |
| Vite | Bundler y servidor de desarrollo |
| React Router v6 | Navegación SPA |
| Lucide React | Iconografía |

---

## 🚀 Instalación y puesta en marcha

### 1. Clonar el repositorio

```bash
git clone <url-del-repo>
cd Bookit-Amir
```

### 2. Configurar el Backend

```bash
cd bookit-backend
npm install
```

Crea el archivo `.env` en `bookit-backend/` con las siguientes variables:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/bookit
JWT_SECRET=tu_secreto_seguro_aqui
```

> ⚠️ **Nunca subas el archivo `.env` al repositorio.**

Inicia el servidor:

```bash
# Desarrollo (con hot-reload)
npm run dev

# Producción
npm start
```

El backend corre en: `http://localhost:3000`

### 3. Configurar el Frontend

```bash
cd ../bookit-frontend
npm install
npm run dev
```

El frontend corre en: `http://localhost:5173`

---

## 🔐 Rutas de la API

### Autenticación (públicas)

| Método | Endpoint | Descripción |
|---|---|---|
| `POST` | `/api/auth/register` | Registrar un nuevo usuario |
| `POST` | `/api/auth/login` | Iniciar sesión y obtener JWT |

#### `POST /api/auth/register`
```json
// Body
{
  "fullName": "Juan Pérez",
  "email": "juan@correo.com",
  "password": "micontraseña123"
}

// Respuesta 201
{
  "message": "Usuario registrado exitosamente",
  "userId": "<mongo_id>"
}
```

#### `POST /api/auth/login`
```json
// Body
{
  "email": "juan@correo.com",
  "password": "micontraseña123"
}

// Respuesta 200
{
  "message": "Autenticación exitosa",
  "token": "<jwt>",
  "user": { "id": "...", "fullName": "Juan Pérez", "email": "juan@correo.com" }
}
```

### Citas (requieren JWT)

Todas las rutas bajo `/api/appointments` requieren el header:

```
Authorization: Bearer <token>
```

---

## 🏗 Arquitectura del Backend

El backend sigue el patrón **MVC**:

```
src/
├── app.js                  # Punto de entrada, middleware global
├── config/
│   └── db.js               # Conexión a MongoDB
├── controllers/
│   └── authController.js   # Lógica de las rutas auth
├── services/
│   └── authService.js      # Lógica de negocio (register, login)
├── models/                 # Modelos Mongoose
├── routes/
│   ├── authRoutes.js       # Rutas de autenticación
│   └── appointmentRoutes.js
└── middlewares/
    ├── requireAuth.js      # Protección JWT de rutas privadas
    └── errorHandler.js     # Manejo global de errores
```

---

## 🖥 Páginas del Frontend

| Ruta | Componente | Acceso |
|---|---|---|
| `/login` | `Login.jsx` | Público |
| `/register` | `Register.jsx` | Público |
| `/dashboard` | `Dashboard.jsx` | Privado (requiere sesión) |

---

## 📄 Licencia

MIT © 2026 Bookit
