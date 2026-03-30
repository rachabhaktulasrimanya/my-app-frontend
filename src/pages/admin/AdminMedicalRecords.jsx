import { useEffect, useState } from "react";
import { getAllRecords, deleteRecord } from "../../api/medicalApi";
import Layout from "../../components/Layout";
import "../../styles/dashboard.css";

function AdminMedicalRecords(){

 const [records,setRecords] = useState([]);
 const [loading,setLoading] = useState(true);

 // Pagination state
 const [currentPage,setCurrentPage] = useState(1);
 const recordsPerPage = 5;

 useEffect(()=>{

  loadRecords();

 },[]);

 const loadRecords = ()=>{

  getAllRecords()
   .then(res=>{
    setRecords(res.data);
    setLoading(false);
   })
   .catch(err=>{
    console.error("Error loading records:",err);
    setLoading(false);
   });

 };

 const remove = async(id)=>{

  try{

   await deleteRecord(id);

   setRecords(records.filter(r=>r.id!==id));

  }catch(err){

   console.error("Delete error:",err);

  }

 };

 // Pagination logic
 const indexOfLast = currentPage * recordsPerPage;
 const indexOfFirst = indexOfLast - recordsPerPage;
 const currentRecords = records.slice(indexOfFirst,indexOfLast);

 const totalPages = Math.ceil(records.length / recordsPerPage);

 if(loading){
  return(
   <Layout>
    <div className="loading">
     Loading Medical Records...
    </div>
   </Layout>
  )
 }

 return(

  <Layout>

   {/* HEADER CARD */}

   <div style={headerCard}>

    <div style={{display:"flex",alignItems:"center",gap:"18px"}}>

     <div style={headerIcon}>
      📄
     </div>

     <div>

      <h1 style={{margin:0}}>Medical Records</h1>

      <p style={{margin:"6px 0 0",opacity:0.9}}>
       Manage and access all patient medical documents
      </p>

     </div>

    </div>

   </div>


   {/* TABLE */}

   <div className="table-container">

    <table className="records-table">

     <thead>

      <tr>
       <th>ID</th>
       <th>File</th>
       <th>Patient</th>
       <th>Doctor</th>
       <th>Date</th>
       <th>Actions</th>
      </tr>

     </thead>

     <tbody>

      {records.length===0 && (

       <tr>
        <td colSpan="6" className="empty">
         No medical records found
        </td>
       </tr>

      )}

      {currentRecords.map(record=>(

       <tr key={record.id}>

        <td>{record.id}</td>

        <td className="file-name">
         {record.fileName}
        </td>

        <td>{record.patientId}</td>

        <td>{record.doctorId}</td>

        <td>{record.uploadDate}</td>

        <td>

         <button
          className="btn-download"
          onClick={()=>window.open(
           `http://localhost:8080/api/medical-records/download/${record.id}`
          )}
         >
          Download
         </button>

         <button
          className="btn-delete"
          onClick={()=>remove(record.id)}
         >
          Delete
         </button>

        </td>

       </tr>

      ))}

     </tbody>

    </table>

   </div>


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


/* HEADER STYLES */

const headerCard = {
 background: "linear-gradient(90deg,#6366f1,#9333ea)",
 padding: "35px",
 borderRadius: "18px",
 color: "white",
 marginBottom: "30px"
};

const headerIcon = {
 background: "rgba(255,255,255,0.2)",
 padding: "14px",
 borderRadius: "12px",
 fontSize: "22px"
};

export default AdminMedicalRecords;