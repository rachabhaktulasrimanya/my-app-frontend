import { useEffect, useState } from "react";
import API from "../api/axios";
import StarIcon from "@mui/icons-material/Star";
import PersonIcon from "@mui/icons-material/Person";
import StarRating from "./StarRating";
export default function TopDoctors(){

 const [doctors,setDoctors] = useState([]);

 useEffect(()=>{
  load();
 },[]);

 const load = async ()=>{
  const res = await API.get("/reviews/top-doctors");
  setDoctors(res.data);
 };

 return(

  <div style={{
   marginTop:"30px"
  }}>

   <h2 style={{marginBottom:"20px"}}>
    ⭐ Top Reviewed Doctors
   </h2>

   <div style={{
    display:"grid",
    gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))",
    gap:"20px"
   }}>

    {doctors.map(d=>(
     <div key={d.doctorId} style={card}>

      <div style={avatar}>
        <PersonIcon/>
      </div>

      <div style={{flex:1}}>

        <h3 style={{margin:"0"}}>
          Dr. {d.doctorName}
        </h3>

        <p style={{margin:"5px 0",color:"#777"}}>
          {d.specialization}
        </p>

        <StarRating rating={d.avgRating}/>

        <p style={{fontSize:"13px",marginTop:"5px"}}>
          {d.totalReviews} Reviews
        </p>

      </div>

     </div>
    ))}

   </div>

  </div>

 );

}

const card = {
 display:"flex",
 gap:"15px",
 padding:"20px",
 background:"#fff",
 borderRadius:"14px",
 boxShadow:"0 6px 16px rgba(0,0,0,0.06)"
};

const avatar = {
 width:"60px",
 height:"60px",
 borderRadius:"14px",
 background:"#e0f2fe",
 display:"flex",
 alignItems:"center",
 justifyContent:"center",
 fontSize:"26px",
 color:"#0284c7"
};