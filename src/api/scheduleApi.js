import api from "./axios";

export const addSchedule = (data) =>
  api.post("/schedule/add", data);

export const getDoctorSchedule = (doctorId) =>
  api.get(`/schedule/doctor/${doctorId}`);