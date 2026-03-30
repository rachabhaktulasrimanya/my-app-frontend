import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { jwtDecode } from "jwt-decode";
import API from "../../api/axios";
import { updateAppointment, cancelAppointment } from "../../api/appointmentApi";
import { Button } from "@mui/material";

function MyAppointments(){

 const [appointments,setAppointments] = useState([]);

 const [currentPage,setCurrentPage] = useState(1);
 const recordsPerPage = 5;

 const token = localStorage.getItem("token");
 const decoded = token ? jwtDecode(token) : null;
 const patientId = decoded?.id;

 const loadAppointments = async () => {

  try{

   const res = await API.get(`/appointments/patient/${patientId}`);
   setAppointments(res.data);

  }catch(err){

   console.error("Error fetching appointments",err);

  }

 };

 useEffect(()=>{

  if(patientId){
   loadAppointments();
  }

 },[patientId]);

 const handleUpdate = async (appointment) => {

  const newDate = prompt("Enter new date", appointment.date);
  const newTime = prompt("Enter new time", appointment.time);

  if(!newDate || !newTime) return;

  try{

   await updateAppointment(appointment.id,{
    doctorId: appointment.doctor.id,
    patientId: appointment.patient.id,
    date: newDate,
    time: newTime
   });

   loadAppointments();

  }catch(err){

   alert(err.response?.data?.message || "Update failed");

  }

 };

 const handleCancel = async (id) => {

  if(!window.confirm("Cancel this appointment?")) return;

  try{

   await cancelAppointment(id);
   loadAppointments();

  }catch(err){

   alert(err.response?.data?.message || "Cancel failed");

  }

 };


 // Pagination logic
 const indexOfLast = currentPage * recordsPerPage;
 const indexOfFirst = indexOfLast - recordsPerPage;
 const currentAppointments = appointments.slice(indexOfFirst,indexOfLast);

 const totalPages = Math.ceil(appointments.length / recordsPerPage);


 // Stats calculations
 const upcomingCount = appointments.filter(a=>a.status==="APPROVED").length;
 const pendingCount = appointments.filter(a=>a.status==="PENDING").length;
 const completedCount = appointments.filter(a=>a.status==="COMPLETED").length;

 return(

  <Layout>

   {/* HEADER */}

   <div style={{marginBottom:"25px"}}>

    <h1 style={{marginBottom:"5px"}}>My Appointments</h1>

    <p style={{color:"#64748b"}}>
     View and manage your appointment history
    </p>

   </div>


   {/* STATS */}

   <div style={{
    display:"grid",
    gridTemplateColumns:"repeat(4,1fr)",
    gap:"20px",
    marginBottom:"30px"
   }}>

    <StatCard title="Total" value={appointments.length} color="#dbeafe"/>

    <StatCard title="Upcoming" value={upcomingCount} color="#d1fae5"/>

    <StatCard title="Pending" value={pendingCount} color="#fef3c7"/>

    <StatCard title="Completed" value={completedCount} color="#ede9fe"/>

   </div>


   {/* HISTORY CARD */}

   <div style={{
    background:"#fff",
    borderRadius:"14px",
    boxShadow:"0 4px 12px rgba(0,0,0,0.05)",
    overflow:"hidden"
   }}>

    <div style={{
     padding:"18px 22px",
     borderBottom:"1px solid #e5e7eb",
     display:"flex",
     alignItems:"center",
     gap:"10px"
    }}>

     <div style={{
      width:"40px",
      height:"40px",
      background:"#e0f2fe",
      borderRadius:"10px",
      display:"flex",
      alignItems:"center",
      justifyContent:"center"
     }}>
      📅
     </div>

     <h2 style={{margin:0}}>Appointment History</h2>

    </div>


    {/* TABLE */}

    <div className="table-container">

     <table className="records-table">

      <thead>

       <tr>
        <th>Doctor</th>
        <th>Date</th>
        <th>Status</th>
        <th>Action</th>
       </tr>

      </thead>

      <tbody>

       {currentAppointments.map((a)=>(

        <tr key={a.id}>

         <td>

          <div style={{display:"flex",alignItems:"center",gap:"10px"}}>

           <div style={{
            width:"38px",
            height:"38px",
            borderRadius:"10px",
            background:"#0ea5e9",
            color:"#fff",
            display:"flex",
            alignItems:"center",
            justifyContent:"center",
            fontWeight:"bold"
           }}>
            {a.doctor?.name?.charAt(0)}
           </div>

           Dr. {a.doctor?.name}

          </div>

         </td>

         <td>{a.date}</td>

         <td>

          <StatusBadge status={a.status}/>

         </td>

         <td>

          {a.status === "PENDING" && (
           <>
            <Button onClick={()=>handleUpdate(a)}>Edit</Button>

            <Button
             color="error"
             onClick={()=>handleCancel(a.id)}
            >
             Cancel
            </Button>
           </>
          )}

         </td>

        </tr>

       ))}

      </tbody>

     </table>

    </div>

   </div>


   {/* PAGINATION */}

   <div style={{display:"flex",justifyContent:"center",marginTop:"20px",gap:"10px"}}>

    <button
     disabled={currentPage===1}
     onClick={()=>setCurrentPage(currentPage-1)}
    >
     Previous
    </button>

    <span>
     Page {currentPage} of {totalPages || 1}
    </span>

    <button
     disabled={currentPage===totalPages || totalPages===0}
     onClick={()=>setCurrentPage(currentPage+1)}
    >
     Next
    </button>

   </div>

  </Layout>

 );

}


function StatCard({title,value,color}){

 return(

  <div style={{
   background:"#fff",
   borderRadius:"14px",
   padding:"20px",
   boxShadow:"0 4px 10px rgba(0,0,0,0.05)",
   position:"relative",
   overflow:"hidden"
  }}>

   <div style={{
    position:"absolute",
    top:-40,
    right:-40,
    width:"120px",
    height:"120px",
    borderRadius:"50%",
    background:color
   }}/>

   <h2>{value}</h2>

   <p style={{color:"#64748b"}}>{title}</p>

  </div>

 )

}


function StatusBadge({status}){

 const colors={
  COMPLETED:"#dbeafe",
  APPROVED:"#d1fae5",
  PENDING:"#fef3c7",
  REJECTED:"#fee2e2"
 }

 return(

  <span style={{
   background:colors[status] || "#f1f5f9",
   padding:"6px 14px",
   borderRadius:"20px",
   fontSize:"13px",
   fontWeight:"600"
  }}>
   {status}
  </span>

 )

}

export default MyAppointments;