const authService = require('../services/authService');

const register = async (req, res, next) => {
  try {
    const { email, password, fullName } = req.body;
    const user = await authService.registerUser(email, password, fullName);
    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      userId: user._id
    });
  } catch (error) {
    if (error.message === 'El correo electrónico ya está registrado') {
      return res.status(400).json({ error: error.message });
    }
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const { token, user } = await authService.authenticateUser(email, password);

    res.status(200).json({
      message: 'Autenticación exitosa',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email
      }
    });
  } catch (error) {
    if (error.message === 'Credenciales inválidas') {
      return res.status(401).json({ error: error.message });
    }
    next(error);
  }
};

module.exports = { register, login };
