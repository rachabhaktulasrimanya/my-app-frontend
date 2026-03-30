import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import API from "../../api/axios";
import "../../styles/admin.css";
import TopDoctors from "../../components/TopDoctors";
function AdminDashboard(){

 const [stats,setStats] = useState({
  totalDoctors:0,
  totalPatients:0,
  totalAppointments:0,
  pendingAppointments:0,
  approvedAppointments:0,
  rejectedAppointments:0
 });

 const [display,setDisplay] = useState({
  doctors:0,
  patients:0,
  appointments:0,
  pending:0,
  approved:0,
  rejected:0
 });

 useEffect(()=>{
  loadStats();
 },[]);

 const loadStats = async () => {

  try{

   const res = await API.get("/admin/stats");

   const data = res.data;

   setStats(data);

   animateNumbers(data);

  }catch(err){
   console.error("Stats error:",err);
  }

 };

 const animateNumbers = (data)=>{

  const duration = 600;
  const steps = 20;

  const interval = duration / steps;

  let step = 0;

  const counter = setInterval(()=>{

   step++;

   setDisplay({
    doctors:Math.floor(data.totalDoctors*(step/steps)),
    patients:Math.floor(data.totalPatients*(step/steps)),
    appointments:Math.floor(data.totalAppointments*(step/steps)),
    pending:Math.floor(data.pendingAppointments*(step/steps)),
    approved:Math.floor(data.approvedAppointments*(step/steps)),
    rejected:Math.floor(data.rejectedAppointments*(step/steps))
   });

   if(step >= steps){
    clearInterval(counter);
   }

  },interval);

 };

 return(

  <Layout>

   <div className="admin-header">

    <h1 className="admin-title">Admin Dashboard</h1>

    <p className="admin-subtitle">
     Welcome back! Here's your hospital overview.
    </p>

   </div>


   {/* MAIN STATS */}

   <div className="dashboard-grid">

    <div className="dashboard-card blue">
     <div className="card-header">
      <div className="card-icon">👨‍⚕️</div>
      <span>Total Doctors</span>
     </div>

     <h1>{display.doctors}</h1>

     <p className="card-desc">Active medical staff</p>
    </div>


    <div className="dashboard-card green">
     <div className="card-header">
      <div className="card-icon">🧑‍🤝‍🧑</div>
      <span>Total Patients</span>
     </div>

     <h1>{display.patients}</h1>

     <p className="card-desc">Registered patients</p>
    </div>


    <div className="dashboard-card purple">
     <div className="card-header">
      <div className="card-icon">📅</div>
      <span>Total Appointments</span>
     </div>

     <h1>{display.appointments}</h1>

     <p className="card-desc">All time bookings</p>
    </div>

   </div>


   {/* APPOINTMENT STATUS */}

   <div className="status-title">
    Appointment Status
   </div>

   <div className="dashboard-grid">

    <div className="dashboard-card orange">

     <div className="card-header">
      <div className="card-icon">⏳</div>
      <span>Pending</span>
     </div>

     <h1>{display.pending}</h1>

     <p className="card-desc">Awaiting approval</p>

    </div>


    <div className="dashboard-card success">

     <div className="card-header">
      <div className="card-icon">✅</div>
      <span>Approved</span>
     </div>

     <h1>{display.approved}</h1>

     <p className="card-desc">Ready for consultation</p>

    </div>


    <div className="dashboard-card red">

     <div className="card-header">
      <div className="card-icon">❌</div>
      <span>Rejected</span>
     </div>

     <h1>{display.rejected}</h1>

     <p className="card-desc">Declined appointments</p>

    </div>

   </div>
   <TopDoctors/>

  </Layout>

 )

}

export default AdminDashboard;