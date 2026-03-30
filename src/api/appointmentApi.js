import API from "./axios";

export const getAllAppointments = () => API.get("/appointments");

export const getAppointmentsPage = (page, size) =>
  API.get(`/appointments/page?page=${page}&size=${size}`);

export const getAppointmentsByStatus = (status) =>
  API.get(`/appointments/status/${status}`);

export const getDoctorAppointments = (doctorId) =>
  API.get(`/appointments/doctor/${doctorId}`);

export const getDoctorAppointmentsByStatus = (doctorId, status) =>
  API.get(`/appointments/doctor/${doctorId}/status/${status}`);

export const getPatientAppointments = (patientId) =>
  API.get(`/appointments/patient/${patientId}`);

export const getPatientAppointmentsByStatus = (patientId, status) =>
  API.get(`/appointments/patient/${patientId}/status/${status}`);

export const bookAppointment = (data) =>
  API.post("/appointments/book", data);

export const cancelAppointment = (id) =>
  API.put(`/appointments/cancel/${id}`);

export const updateAppointment = (id, data) =>
  API.put(`/appointments/update/${id}`, data);

export const completeAppointment = (id) =>
  API.put(`/appointments/complete/${id}`);

export const approveAppointment = (doctorId, id) =>
  API.put(`/appointments/doctor/${doctorId}/approve/${id}`);

export const rejectAppointment = (doctorId, id) =>
  API.put(`/appointments/doctor/${doctorId}/reject/${id}`);