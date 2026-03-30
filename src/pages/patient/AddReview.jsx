import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import { addReview } from "../../api/reviewApi";
import "../../styles/patient.css";
import { getDoctors } from "../../api/doctorApi";
import { jwtDecode } from "jwt-decode";

function AddReview(){

 const navigate = useNavigate()

 const [doctorId,setDoctorId] = useState("")
 const [patientId,setPatientId] = useState("")
 const [rating,setRating] = useState(0)
 const [comment,setComment] = useState("")
 const [doctors,setDoctors] = useState([])

 // LOAD DOCTORS
 useEffect(()=>{
  getDoctors()
   .then(res=>{
    setDoctors(res.data)
   })
   .catch(err=>{
    console.error("Error loading doctors:",err)
   })

  // GET PATIENT ID FROM TOKEN
  const token = localStorage.getItem("token")

  if(token){
   try{
    const decoded = jwtDecode(token)
    setPatientId(decoded.id)
   }
   catch(err){
    console.error("Token decode error:",err)
   }
  }

 },[])

 const submitReview = async ()=>{

  if(!doctorId || !patientId || !rating){
   alert("Please fill all fields")
   return
  }

  try{

   await addReview({
    doctorId,
    patientId,
    rating,
    comment
   })

   alert("Review submitted")

   navigate("/patient")

  }catch(err){
   console.error(err)
   alert("Error submitting review")
  }

 }

 return(

  <Layout>

   {/* HEADER */}

   <div style={{marginBottom:"30px"}}>

    <button
     className="back-btn"
     onClick={()=>navigate("/patient")}
    >
     ←
    </button>

    <h1 style={{marginBottom:"4px"}}>Add Review</h1>

    <p style={{color:"#64748b"}}>
     Share your experience with a doctor
    </p>

   </div>


   {/* REVIEW CARD */}

   <div style={{
    maxWidth:"850px",
    margin:"0 auto",
    background:"#ffffff",
    borderRadius:"14px",
    boxShadow:"0 6px 18px rgba(0,0,0,0.08)",
    overflow:"hidden"
   }}>

    {/* CARD HEADER */}

    <div style={{
     background:"#f7f1e5",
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
      background:"#fde68a",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      fontSize:"18px"
     }}>
      ⭐
     </div>

     <div>

      <h2 style={{margin:0}}>Write Your Review</h2>

      <p style={{margin:0,color:"#64748b"}}>
       Help others by sharing your experience
      </p>

     </div>

    </div>


    {/* FORM BODY */}

    <div style={{
     padding:"30px",
     display:"flex",
     flexDirection:"column",
     gap:"22px"
    }}>


     {/* DOCTOR SELECT */}

     <div className="form-group">

      <label>Select Doctor</label>

      <select
 value={doctorId}
 onChange={(e)=>setDoctorId(e.target.value)}
 style={{
  width:"100%",
  padding:"12px",
  borderRadius:"8px",
  border:"1px solid #d1d5db",
  fontSize:"14px",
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


     {/* PATIENT ID */}

     <div className="form-group">

      <label>Patient ID</label>

      <input
       type="number"
       placeholder="Patient ID"
       value={patientId}
       readOnly
      />

     </div>


     {/* RATING */}

     <div className="form-group">

      <label>Your Rating</label>

      <div style={{
       background:"#f8fafc",
       padding:"15px",
       borderRadius:"10px",
       display:"flex",
       alignItems:"center",
       gap:"10px"
      }}>

       {[1,2,3,4,5].map((star)=>(
        <span
         key={star}
         className={rating >= star ? "star active" : "star"}
         onClick={()=>setRating(star)}
         style={{
          fontSize:"28px",
          cursor:"pointer"
         }}
        >
         ★
        </span>
       ))}

       <span style={{marginLeft:"10px",fontWeight:"600"}}>
        {rating}/5
       </span>

      </div>

      <small style={{color:"#64748b"}}>
       Click to rate
      </small>

     </div>


     {/* COMMENT */}

     <div className="form-group">

      <label>Your Feedback</label>

      <textarea
       rows="5"
       maxLength="500"
       placeholder="Share details about your experience with this doctor..."
       value={comment}
       onChange={(e)=>setComment(e.target.value)}
      />

      <div style={{
       textAlign:"right",
       fontSize:"12px",
       color:"#64748b"
      }}>
       {comment.length}/500 characters
      </div>

     </div>


     {/* SUBMIT BUTTON */}

     <button
      className="submit-review"
      onClick={submitReview}
      style={{
       background:"#7bb6d4",
       padding:"14px",
       borderRadius:"10px",
       border:"none",
       color:"#fff",
       fontSize:"16px",
       fontWeight:"600",
       cursor:"pointer"
      }}
     >
      ✈ Submit Review
     </button>

    </div>

   </div>

  </Layout>

 )

}

export default AddReview