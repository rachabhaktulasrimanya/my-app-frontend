import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import "../styles/dashboard.css";

function Sidebar(){

 const token = localStorage.getItem("token");

 if(!token){
  return null;
 }

 let role = "";
 let email = "";

 try{
  const decoded = jwtDecode(token);
  role = decoded.role;
  email=decoded.email || decoded.sub;
 }
 catch(err){
  console.error("Token decode error:", err);
  return null;
 }

 

 return(

  <div className="sidebar">

   <h2 className="logo-text">HealthCare</h2>

   {/* ADMIN MENU */}
   {role === "ADMIN" && (
    <>
     <Link className="menu" to="/admin">Dashboard</Link>
     <Link className="menu" to="/admin/doctors">Doctors</Link>
     <Link className="menu" to="/admin/patients">Patients</Link>
     <Link className="menu" to="/admin/appointments">Appointments</Link>

     <Link className="menu" to="/admin/records">Medical Records</Link>
     <Link className="menu" to="/admin/analytics">Analytics</Link>
    </>
   )}

   {role === "DOCTOR" && (
    <>
     <Link className="menu" to="/doctor">Dashboard</Link>
     <Link className="menu" to="/doctor/appointments">Appointments</Link>
     <Link className="menu" to="/doctor/schedule">Schedule</Link>
     <Link className="menu" to="/doctor/reviews" >Reviews</Link>

    </>
   )}

   {role === "PATIENT" && (
    <>
     <Link className="menu" to="/patient">Dashboard</Link>
     <Link className="menu" to="/patient/book">Book Appointment</Link>
     <Link className="menu" to="/patient/appointments">My Appointments</Link>

     <Link className="menu" to="/patient/records">Medical Records</Link>
     <Link className="menu" to="/patient/review">Add Review</Link>
     <Link className="menu" to="/patient/upload-record">Upload Record</Link>
    </>
   )}

   {/* PROFILE CARD */}

   <div className="sidebar-profile">

    <div className="avatar">
 👤
</div>

    <div>
     <div className="profile-name">{email}</div>
     <div className="profile-role">{role}</div>
    </div>

   </div>

   <div
    className="logout"
    onClick={()=>{
     localStorage.removeItem("token");
     window.location="/";
    }}
   >
    Logout
   </div>

  </div>

 );

}

export default Sidebar;