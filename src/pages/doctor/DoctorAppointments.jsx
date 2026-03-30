import { useEffect, useState } from "react"
import {
 Table, TableBody, TableCell, TableContainer,
 TableHead, TableRow, Paper, Button
} from "@mui/material"

import API from "../../api/axios"
import { jwtDecode } from "jwt-decode"
import { completeAppointment, approveAppointment, rejectAppointment } from "../../api/appointmentApi"
import Layout from "../../components/Layout"

import PersonIcon from "@mui/icons-material/Person"
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth"
import AccessTimeIcon from "@mui/icons-material/AccessTime"
import CheckCircleIcon from "@mui/icons-material/CheckCircle"
import PendingIcon from "@mui/icons-material/Pending"
import CancelIcon from "@mui/icons-material/Cancel"

function DoctorAppointments(){

 const [appointments,setAppointments] = useState([])
 const [doctorId,setDoctorId] = useState(null)

 const [currentPage,setCurrentPage] = useState(1)
 const recordsPerPage = 5

 useEffect(()=>{

  const token = localStorage.getItem("token")
  if(!token) return

  const decoded = jwtDecode(token)
  const id = decoded.id

  setDoctorId(id)

  fetchAppointments(id)

 },[])

 const fetchAppointments = async(id)=>{

  const res = await API.get(`/appointments/doctor/${id}`)

  setAppointments(res.data)

 }

 const complete = async(id)=>{

  await completeAppointment(id)

  fetchAppointments(doctorId)

 }

 /* NEW FUNCTION - APPROVE */

 const approve = async(id)=>{

  await approveAppointment(doctorId,id)

  fetchAppointments(doctorId)

 }

 /* NEW FUNCTION - REJECT */

 const reject = async(id)=>{

  await rejectAppointment(doctorId,id)

  fetchAppointments(doctorId)

 }

 // pagination
 const indexOfLast = currentPage * recordsPerPage
 const indexOfFirst = indexOfLast - recordsPerPage
 const current = appointments.slice(indexOfFirst,indexOfLast)
 const totalPages = Math.ceil(appointments.length / recordsPerPage)

 const pending = appointments.filter(a=>a.status==="PENDING").length
 const approved = appointments.filter(a=>a.status==="APPROVED").length
 const completed = appointments.filter(a=>a.status==="COMPLETED").length

 return(

  <Layout>

   {/* HEADER */}

   <div style={{marginBottom:"30px"}}>

    <h1 style={{marginBottom:"5px"}}>My Appointments</h1>

    <p style={{color:"#6b7280"}}>
     Manage your patient appointments
    </p>

   </div>


   {/* STATS */}

   <div style={{
    display:"grid",
    gridTemplateColumns:"repeat(4,1fr)",
    gap:"20px",
    marginBottom:"30px"
   }}>

    <StatCard
     title="Pending"
     value={pending}
     color="#f59e0b"
     icon={<PendingIcon/>}
    />

    <StatCard
     title="Approved"
     value={approved}
     color="#10b981"
     icon={<CheckCircleIcon/>}
    />

    <StatCard
     title="Total"
     value={appointments.length}
     color="#3b82f6"
     icon={<PersonIcon/>}
    />

    <StatCard
     title="Completed"
     value={completed}
     color="#8b5cf6"
     icon={<CheckCircleIcon/>}
    />

   </div>


   {/* TABLE */}

   <div style={{
    background:"#fff",
    borderRadius:"12px",
    boxShadow:"0 4px 15px rgba(0,0,0,0.05)",
    padding:"20px"
   }}>

    <h2 style={{marginBottom:"20px"}}>All Appointments</h2>

    <TableContainer component={Paper} elevation={0}>

     <Table>

      <TableHead>

       <TableRow>

        <TableCell>ID</TableCell>
        <TableCell>Patient</TableCell>
        <TableCell>Date</TableCell>
        <TableCell>Time</TableCell>
        <TableCell>Status</TableCell>
        <TableCell>Action</TableCell>

       </TableRow>

      </TableHead>


      <TableBody>

       {current.map(a=>(

        <TableRow key={a.id}>

         <TableCell>#{a.id}</TableCell>

         <TableCell>

          <div style={{display:"flex",alignItems:"center",gap:"10px"}}>

           <div style={{
            width:"35px",
            height:"35px",
            borderRadius:"50%",
            background:"#dbeafe",
            display:"flex",
            alignItems:"center",
            justifyContent:"center",
            fontWeight:"bold"
           }}>
            {a.patient?.name?.charAt(0)}
           </div>

           <div>

            <div>{a.patient?.name}</div>

            <small style={{color:"#6b7280"}}>
             {a.patient?.email}
            </small>

           </div>

          </div>

         </TableCell>

         <TableCell>

          <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
           <CalendarMonthIcon fontSize="small"/>
           {a.date}
          </div>

         </TableCell>

         <TableCell>

          <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
           <AccessTimeIcon fontSize="small"/>
           {a.time}
          </div>

         </TableCell>


         {/* STATUS */}

         <TableCell>

          <StatusBadge status={a.status}/>

         </TableCell>


         {/* ACTION */}

         <TableCell>

          {/* NEW APPROVE + REJECT BUTTONS */}

          {a.status === "PENDING" && (

           <div style={{display:"flex",gap:"10px"}}>

            <Button
             variant="contained"
             color="success"
             onClick={()=>approve(a.id)}
            >
             Approve
            </Button>

            <Button
             variant="contained"
             color="error"
             onClick={()=>reject(a.id)}
            >
             Reject
            </Button>

           </div>

          )}

          {a.status === "APPROVED" && (

           <Button
            variant="contained"
            color="primary"
            onClick={()=>complete(a.id)}
           >
            Complete
           </Button>

          )}

          {a.status !== "APPROVED" && a.status !== "PENDING" && (
           <span style={{color:"#6b7280"}}>No actions</span>
          )}

         </TableCell>

        </TableRow>

       ))}

      </TableBody>

     </Table>

    </TableContainer>

   </div>


   {/* PAGINATION */}

   <div style={{
    marginTop:"20px",
    display:"flex",
    justifyContent:"center",
    gap:"10px"
   }}>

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

 )

}


/* STATUS BADGE */

function StatusBadge({status}){

 const styles={
  PENDING:{background:"#fef3c7",color:"#b45309"},
  APPROVED:{background:"#d1fae5",color:"#047857"},
  REJECTED:{background:"#fee2e2",color:"#b91c1c"},
  COMPLETED:{background:"#dbeafe",color:"#1d4ed8"}
 }

 const style=styles[status] || {}

 return(

  <span style={{
   padding:"6px 12px",
   borderRadius:"20px",
   fontSize:"13px",
   fontWeight:"600",
   ...style
  }}>
   {status}
  </span>

 )

}


/* STAT CARD */

function StatCard({title,value,color,icon}){

 return(

  <div style={{
   border:`1px solid ${color}`,
   borderRadius:"12px",
   padding:"20px",
   display:"flex",
   alignItems:"center",
   gap:"15px",
   background:"#fff"
  }}>

   <div style={{
    background:color,
    color:"#fff",
    width:"40px",
    height:"40px",
    borderRadius:"10px",
    display:"flex",
    alignItems:"center",
    justifyContent:"center"
   }}>
    {icon}
   </div>

   <div>

    <h2 style={{margin:0}}>{value}</h2>
    <p style={{margin:0,color:"#6b7280"}}>{title}</p>

   </div>

  </div>

 )

}

export default DoctorAppointments