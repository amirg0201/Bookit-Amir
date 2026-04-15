const express = require('express');
const router = express.Router();

const {
  createAppointment,
  getUserAppointments,
  updateAppointment,
  cancelAppointment
} = require('../controllers/appointmentController');

router.post('/', createAppointment);
router.get('/', getUserAppointments);
router.put('/:appointmentId', updateAppointment);
router.delete('/:appointmentId', cancelAppointment);

module.exports = router;
