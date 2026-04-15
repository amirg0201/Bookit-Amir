const appointmentService = require('../services/appointmentService');

const createAppointment = async (req, res, next) => {
  try {
    const { title, scheduledAt } = req.body;
    const userId = req.user.id;

    const newAppointment = await appointmentService.scheduleAppointment({
      userId,
      title,
      scheduledAt
    });

    res.status(201).json(newAppointment);
  } catch (error) {
    next(error);
  }
};

const getUserAppointments = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const appointments = await appointmentService.findAppointmentsByUser(userId);
    
    res.status(200).json(appointments);
  } catch (error) {
    next(error);
  }
};

const updateAppointment = async (req, res, next) => {
  try {
    const { appointmentId } = req.params;
    const updateData = req.body;
    
    const updatedAppointment = await appointmentService.modifyAppointment(
      appointmentId, 
      req.user.id, 
      updateData
    );

    if (!updatedAppointment) {
      return res.status(404).json({ error: 'Cita no encontrada o no tienes permisos' });
    }

    res.status(200).json(updatedAppointment);
  } catch (error) {
    next(error);
  }
};

const cancelAppointment = async (req, res, next) => {
  try {
    const { appointmentId } = req.params;
    
    const cancelledAppointment = await appointmentService.cancelAppointment(
      appointmentId, 
      req.user.id
    );

    if (!cancelledAppointment) {
      return res.status(404).json({ error: 'Cita no encontrada o no tienes permisos' });
    }

    res.status(200).json({ message: 'Cita cancelada correctamente', appointment: cancelledAppointment });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAppointment,
  getUserAppointments,
  updateAppointment,
  cancelAppointment
};
