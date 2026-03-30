import Layout from "../../components/Layout";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import API from "../../api/axios";
import "../../styles/doctor.css";

function DoctorDashboard(){

 const [stats,setStats] = useState({
  total:0,
  completed:0,
  pending:0
 });

 useEffect(()=>{

  loadStats();

 },[]);

 const loadStats = async()=>{

  try{

   const token = localStorage.getItem("token");

   const decoded = jwtDecode(token);

   const doctorId = decoded.id;

   const res = await API.get(`/appointments/doctor/${doctorId}`);

   const appointments = res.data;

   const completed = appointments.filter(a=>a.status==="COMPLETED").length;

   const pending = appointments.filter(a=>a.status==="PENDING").length;

   setStats({
    total: appointments.length,
    completed,
    pending
   });

  }catch(err){
   console.error(err);
  }

 };

 return(

  <Layout>

   <h1 className="page-title">Doctor Dashboard</h1>

   {/* Statistics */}

   <div className="doctor-stats">

    <div className="stat-card blue">

     <h3>Total Appointments</h3>

     <h1>{stats.total}</h1>

     <p style={{ color: "rgba(255,255,255,0.9)" }}>
  View all patient visits
</p>

    </div>

    <div className="stat-card green">

     <h3>Completed</h3>

     <h1>{stats.completed}</h1>

     <p style={{ color: "rgba(255,255,255,0.9)" }}>
  Appointments completed successfully
</p>

    </div>

    <div className="stat-card orange">

     <h3>Pending</h3>

     <h1>{stats.pending}</h1>

     <p style={{ color: "rgba(255,255,255,0.9)" }}>
  Appointments waiting for action
</p>

    </div>

   </div>


   {/* Quick Actions */}

   <h2 className="section-title">Quick Actions</h2>

   <div className="doctor-actions">

    <Link to="/doctor/appointments" className="action-card">

     <div className="icon">📋</div>

     <h3>Appointments</h3>

     <p>View and manage patient appointments</p>

    </Link>


    <Link to="/doctor/schedule" className="action-card">

     <div className="icon">🕒</div>

     <h3>Manage Schedule</h3>

     <p>Set availability and consultation slots</p>

    </Link>

   </div>

  </Layout>

 )

}

export default DoctorDashboard;