const jwt = require('jsonwebtoken');

const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ 
      error: 'Acceso denegado. Se requiere un token de autenticación.' 
    });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decodedPayload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decodedPayload; 
    next();
  } catch (error) {
    return res.status(403).json({ 
      error: 'Token inválido o expirado. Por favor inicie sesión nuevamente.' 
    });
  }
};

module.exports = requireAuth;
