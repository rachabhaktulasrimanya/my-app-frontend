import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { uploadRecord } from "../../api/medicalApi";
import { useNavigate } from "react-router-dom";
//import BackButton from "../../components/BackButton";
import { jwtDecode } from "jwt-decode";
import { getDoctors } from "../../api/doctorApi"; // ✅ added
import { showError, showSuccess } from "../../utils/alerts";

function UploadMedicalRecord(){

 const navigate = useNavigate();

 const token = localStorage.getItem("token");

 let patientId = null;

 if(token){
  try{
   const decoded = jwtDecode(token);
   patientId = decoded.id;
  }
  catch(err){
   console.error("Token decode error:",err);
  }
 }

 const [doctorId,setDoctorId] = useState("");
 const [file,setFile] = useState(null);
 const [doctors,setDoctors] = useState([]); // ✅ added

 // ✅ load doctors
 useEffect(()=>{
  getDoctors()
   .then(res=>{
    setDoctors(res.data);
   })
   .catch(err=>{
    console.error("Error loading doctors:",err);
   });
 },[]);

 const handleSubmit = async(e)=>{

  e.preventDefault();

  const formData = new FormData();

  formData.append("patientId",patientId);
  formData.append("doctorId",doctorId);
  formData.append("file",file);

  try{

   await uploadRecord(formData);

   showSuccess("Medical record uploaded");

   navigate("/patient/medical-records");

  }
  catch(err){

   console.error(err);
   showError("Upload failed");

  }

 };

 return(

  <Layout>



   {/* HEADER */}

   <div style={{marginBottom:"25px"}}>

    <h1 style={{marginBottom:"5px"}}>Upload Record</h1>

    <p style={{color:"#64748b"}}>
     Add a new medical document to your records
    </p>

   </div>


   {/* UPLOAD CARD */}

   <form
    onSubmit={handleSubmit}
    style={{
     maxWidth:"850px",
     margin:"0 auto",
     background:"#ffffff",
     borderRadius:"14px",
     boxShadow:"0 6px 18px rgba(0,0,0,0.08)",
     overflow:"hidden"
    }}
   >

    {/* CARD HEADER */}

    <div style={{
     background:"#e6f2f8",
     padding:"22px",
     borderBottom:"1px solid #e5e7eb",
     display:"flex",
     alignItems:"center",
     gap:"12px"
    }}>

     <div style={{
      width:"40px",
      height:"40px",
      borderRadius:"10px",
      background:"#cfe8f3",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      fontSize:"18px"
     }}>
      ⬆
     </div>

     <div>

      <h2 style={{margin:0}}>Upload Medical Document</h2>

      <p style={{margin:0,color:"#64748b"}}>
       Upload your medical records securely
      </p>

     </div>

    </div>


    {/* FORM BODY */}

    <div style={{
     padding:"30px",
     display:"flex",
     flexDirection:"column",
     gap:"25px"
    }}>


     {/* DOCTOR SELECT */}

     <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>

      <label style={{fontWeight:"600"}}>Doctor</label>

      <select
       value={doctorId}
       onChange={(e)=>setDoctorId(e.target.value)}
       required
       style={{
        height:"45px",
        padding:"10px",
        borderRadius:"10px",
        border:"1px solid #d1d5db",
        background:"#fff"
       }}
      >

       <option value="">Select Doctor</option>

       {doctors.map(doc=>(
        <option key={doc.id} value={doc.id}>
         Dr. {doc.name} - {doc.specialization}
        </option>
       ))}

      </select>

     </div>


     {/* FILE UPLOAD */}

     <div style={{display:"flex",flexDirection:"column",gap:"10px"}}>

      <label style={{fontWeight:"600"}}>Select File</label>

      <div
       style={{
        border:"2px dashed #cbd5e1",
        borderRadius:"12px",
        padding:"40px",
        textAlign:"center",
        background:"#f8fafc"
       }}
      >

       <div style={{
        fontSize:"40px",
        marginBottom:"10px"
       }}>
        ☁
       </div>

       <p style={{fontWeight:"600"}}>
        Drag & drop your file here
       </p>

       <p style={{color:"#64748b"}}>
        or click to browse files
       </p>

       <p style={{fontSize:"12px",color:"#94a3b8"}}>
        Supported formats: PDF, JPG, PNG, DOC, DOCX
       </p>

       <input
        type="file"
        onChange={(e)=>setFile(e.target.files[0])}
        required
        style={{marginTop:"10px"}}
       />

      </div>

     </div>


     {/* UPLOAD BUTTON */}

     <button
      type="submit"
      style={{
       marginTop:"10px",
       padding:"14px",
       borderRadius:"12px",
       border:"none",
       background:"#7bb6d4",
       color:"#fff",
       fontSize:"16px",
       fontWeight:"600",
       cursor:"pointer"
      }}
     >
      ⬆ Upload Record
     </button>

    </div>

   </form>

  </Layout>

 )

}

export default UploadMedicalRecord