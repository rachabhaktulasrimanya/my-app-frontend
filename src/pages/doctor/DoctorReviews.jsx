import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import API from "../../api/axios";
import StarRating from "../../components/StarRating";

function DoctorReviews(){

 const [reviews,setReviews] = useState([]);
 const [avg,setAvg] = useState(0);
 const [counts,setCounts] = useState({5:0,4:0,3:0,2:0,1:0});

 const user = JSON.parse(localStorage.getItem("user"));

 const doctorId = user?.id;
 const doctorName = user?.name;

 useEffect(()=>{

  if(!doctorId) return;

  loadReviews();

 },[doctorId]);

 const loadReviews = async ()=>{

  try{

   const res = await API.get(`/reviews/doctor/${doctorId}`);
   const data = res.data;

   setReviews(data);

   if(data.length){

    const avgRating =
     data.reduce((s,r)=>s+r.rating,0)/data.length;

    setAvg(avgRating);

    const c = {5:0,4:0,3:0,2:0,1:0};

    data.forEach(r=>{
      if(c[r.rating] !== undefined){
        c[r.rating]++;
      }
    });

    setCounts(c);

   }else{

    setAvg(0);
    setCounts({5:0,4:0,3:0,2:0,1:0});

   }

  }catch(err){

   console.error(err);

   setReviews([]);
   setAvg(0);
   setCounts({5:0,4:0,3:0,2:0,1:0});

  }

 };

 const total = reviews.length;

 const percent = (star)=> total ? (counts[star]/total)*100 : 0;

 if(!doctorId){
  return(
   <Layout>
    <p>Loading doctor...</p>
   </Layout>
  );
 }

 return(

  <Layout>

   <h1 style={{marginBottom:"25px"}}>My Reviews</h1>

   <div style={{
     display:"grid",
     gridTemplateColumns:"1fr 1fr",
     gap:"20px"
   }}>

{/* LEFT CARD */}

<div style={card}>

 <div style={{display:"flex",gap:"15px",alignItems:"center"}}>

  <div style={avatar}>
   {doctorName?.charAt(0)}
  </div>

  <div>
   <h3 style={{margin:0}}>Your Rating</h3>
   <p style={{margin:0,color:"#777"}}>Dr. {doctorName}</p>
  </div>

 </div>

 <div style={{display:"flex",alignItems:"center",gap:"15px",marginTop:"20px"}}>

  <div style={{fontSize:"55px",fontWeight:"700"}}>
   ⭐ {Number(avg).toFixed(1)}
  </div>

  <div>{total} Reviews</div>

 </div>

 {/* PROGRESS BARS */}

 {[5,4,3,2,1].map(star=>(
  <div key={star} style={{marginTop:"10px"}}>

   <div style={{fontSize:"13px"}}>{star} Stars</div>

   <div style={progressBg}>
    <div style={{
      ...progressFill,
      width:`${percent(star)}%`
    }}/>
   </div>

  </div>
 ))}

 {/* FOOTER */}

 <div style={{
   marginTop:"25px",
   display:"flex",
   justifyContent:"space-between",
   fontWeight:"600"
 }}>
  <span>Total Patients {total*5}</span>
  <span>Approval Rate 92%</span>
 </div>

</div>


{/* RIGHT CARD */}

<div style={card}>

 <h3>Recent Reviews</h3>

 {reviews.length === 0 && (
  <p style={{color:"#888",marginTop:"10px"}}>
   No reviews yet
  </p>
 )}

 {reviews.slice(0,5).map(r=>(
  <div key={r.id} style={{
    borderBottom:"1px solid #eee",
    padding:"12px 0"
  }}>

   <StarRating rating={r.rating}/>

   <p style={{margin:"5px 0"}}>{r.comment}</p>

   <small style={{color:"#888"}}>
    {r.date}
   </small>

  </div>
 ))}

</div>

   </div>

  </Layout>

 );

}

const card = {
 background:"white",
 padding:"25px",
 borderRadius:"14px",
 boxShadow:"0 5px 15px rgba(0,0,0,0.08)"
};

const avatar = {
 width:"65px",
 height:"65px",
 borderRadius:"12px",
 background:"#e0f2fe",
 display:"flex",
 alignItems:"center",
 justifyContent:"center",
 fontSize:"28px",
 fontWeight:"700",
 color:"#0284c7"
};

const progressBg = {
 height:"8px",
 background:"#eee",
 borderRadius:"10px"
};

const progressFill = {
 height:"8px",
 background:"#f59e0b",
 borderRadius:"10px"
};

export default DoctorReviews;