import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import AdminDashboard from "./pages/admin/AdminDashboard";
import Doctors from "./pages/admin/Doctors";
import Patients from "./pages/admin/Patients";
import Appointments from "./pages/admin/Appointments";

import DoctorAppointments from "./pages/doctor/DoctorAppointments";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import DoctorSchedule from "./pages/doctor/DoctorSchedule";

import PatientDashboard from "./pages/patient/PatientDashboard";
import BookAppointment from "./pages/patient/BookAppointment";
import MyAppointments from "./pages/patient/MyAppointments";

/* NEW PAGES */

import AddReview from "./pages/patient/AddReview";
import UploadMedicalRecord from "./pages/patient/UploadMedicalRecord";
import AdminMedicalRecords from "./pages/admin/AdminMedicalRecords";
import Analytics from "./pages/admin/Analytics";
import MedicalRecords from "./pages/patient/MedicalRecords";
import DoctorReviews from "./pages/doctor/DoctorReviews";
function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* HOME PAGE (NEW) */}
        <Route path="/" element={<Home />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ADMIN */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/doctors" element={<Doctors />} />
        <Route path="/admin/patients" element={<Patients />} />
        <Route path="/admin/appointments" element={<Appointments />} />

        {/* NEW ADMIN FEATURES */}
        <Route path="/admin/records" element={<AdminMedicalRecords />} />
        <Route path="/admin/analytics" element={<Analytics />} />

        {/* DOCTOR */}
        <Route path="/doctor" element={<DoctorDashboard />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />
        <Route path="/doctor/schedule" element={<DoctorSchedule />} />
        <Route path="/doctor/reviews" element={<DoctorReviews/>}/>
        {/* PATIENT */}
        <Route path="/patient" element={<PatientDashboard />} />
        <Route path="/patient/book" element={<BookAppointment />} />
        <Route path="/patient/appointments" element={<MyAppointments />} />

        {/* NEW PATIENT FEATURES */}
        <Route path="/patient/review" element={<AddReview />} />
        <Route path="/patient/records" element={<MedicalRecords />} />
        <Route path="/patient/upload-record" element={<UploadMedicalRecord />} />
        <Route path="/patient/medical-records" element={<MedicalRecords />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;