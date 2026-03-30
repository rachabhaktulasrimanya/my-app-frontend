import api from "./axios"

/* GET ALL DOCTORS */

export const getDoctors = () => {
  return api.get("/doctors")
}