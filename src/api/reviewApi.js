import api from "./axios";

export const addReview = (data) =>
 api.post("/reviews", data);

export const getDoctorReviews = (doctorId) =>
 api.get(`/reviews/doctor/${doctorId}`);