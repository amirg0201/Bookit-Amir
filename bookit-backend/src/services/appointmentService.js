const Appointment = require('../models/Appointment');

const scheduleAppointment = async (appointmentData) => {
  const appointment = await Appointment.create(appointmentData);
  return appointment;
};

const findAppointmentsByUser = async (userId) => {
  return await Appointment.find({ userId }).sort({ scheduledAt: 1 });
};

const modifyAppointment = async (appointmentId, userId, updateData) => {
  const appointment = await Appointment.findOneAndUpdate(
    { _id: appointmentId, userId },
    { $set: updateData },
    { new: true, runValidators: true }
  );
  return appointment;
};

const cancelAppointment = async (appointmentId, userId) => {
  const appointment = await Appointment.findOneAndUpdate(
    { _id: appointmentId, userId },
    { $set: { status: 'CANCELLED' } },
    { new: true }
  );
  return appointment;
};

module.exports = {
  scheduleAppointment,
  findAppointmentsByUser,
  modifyAppointment,
  cancelAppointment
};
