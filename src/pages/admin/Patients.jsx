import { useEffect,useState } from "react"
import API from "../../api/axios"
import Layout from "../../components/Layout"

import {
 Table,
 TableBody,
 TableCell,
 TableContainer,
 TableHead,
 TableRow,
 Paper
} from "@mui/material"

import PersonIcon from "@mui/icons-material/Person"
import EmailIcon from "@mui/icons-material/Email"
import GroupsIcon from "@mui/icons-material/Groups"
import PhoneIcon from "@mui/icons-material/Phone"

function Patients(){

 const [patients,setPatients] = useState([])

 // Pagination state
 const [currentPage,setCurrentPage] = useState(1)
 const recordsPerPage = 5

 const fetchPatients = async()=>{

  const res = await API.get("/patients")

  setPatients(res.data)

 }

 useEffect(()=>{
  fetchPatients()
 },[])

 // Pagination logic
 const indexOfLast = currentPage * recordsPerPage
 const indexOfFirst = indexOfLast - recordsPerPage
 const currentPatients = patients.slice(indexOfFirst,indexOfLast)

 const totalPages = Math.ceil(patients.length / recordsPerPage)

 return(

  <Layout>

   {/* HEADER CARD */}

   <div className="patients-header">

    <div className="patients-title">

     <div className="patients-icon">
      <GroupsIcon/>
     </div>

     <div>
      <h2>Patients</h2>
      <p>View and manage all registered patients</p>
     </div>

    </div>

    <div className="patients-count">

     <PersonIcon/>

     <div>
      <h3>{patients.length}</h3>
      <span>Total Patients</span>
     </div>

    </div>

   </div>


   {/* TABLE */}

   <TableContainer component={Paper} sx={{maxWidth:900}}>

    <Table>

     <TableHead>

      <TableRow>
       <TableCell><b>ID</b></TableCell>
       <TableCell><b>Patient</b></TableCell>
       <TableCell><b>Email</b></TableCell>
       <TableCell><b>Phone</b></TableCell>
      </TableRow>

     </TableHead>

     <TableBody>

      {currentPatients.map(p=>(

       <TableRow key={p.id}>

        <TableCell>

         <div className="patient-id">
          {p.id}
         </div>

        </TableCell>

        <TableCell>

         <div className="patient-name">

          <div className="patient-avatar">
           <PersonIcon/>
          </div>

          {p.name}

         </div>

        </TableCell>

        <TableCell>

         <div className="patient-email">
          <EmailIcon className="table-icon"/>
          {p.email}
         </div>

        </TableCell>

        <TableCell>

         <div className="patient-phone">
          <PhoneIcon className="table-icon"/>
          {p.phone}
         </div>

        </TableCell>

       </TableRow>

      ))}

     </TableBody>

    </Table>

   </TableContainer>


   {/* Pagination */}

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

 )

}

export default Patients