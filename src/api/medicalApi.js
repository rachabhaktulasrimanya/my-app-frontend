import api from "./axios";

export const uploadRecord = (formData) =>
 api.post("/medical-records/upload", formData);

export const getPatientRecords = (patientId) =>
 api.get(`/medical-records/patient/${patientId}`);

export const getAllRecords = () =>
 api.get("/medical-records");

export const downloadRecord = (id) =>
 api.get(`/medical-records/download/${id}`);

export const deleteRecord = (id) =>
 api.delete(`/medical-records/${id}`);