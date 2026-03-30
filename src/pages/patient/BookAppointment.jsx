import { useEffect, useState } from "react"
import Layout from "../../components/Layout"
import { getDoctors } from "../../api/doctorApi"
import { bookAppointment } from "../../api/appointmentApi"
import { getDoctorSchedule } from "../../api/scheduleApi"
import API from "../../api/axios"
import { jwtDecode } from "jwt-decode"

export default function BookAppointment(){

 const [doctorId,setDoctorId] = useState("")
 const [date,setDate] = useState("")
 const [time,setTime] = useState("")

 const [doctors,setDoctors] = useState([])
 const [schedule,setSchedule] = useState([])

 const [slots,setSlots] = useState([])
 const [hasScheduleForDay,setHasScheduleForDay] = useState(false)

 const token = localStorage.getItem("token")
 const decoded = token ? jwtDecode(token) : null
 const patientId = decoded?.id

 useEffect(()=>{
  getDoctors()
   .then(res=>setDoctors(res.data || []))
   .catch(()=>setDoctors([]))
 },[])

 const loadSchedule = async(id)=>{
  try{
   const res = await getDoctorSchedule(id)
   const schedules = res.data || []
   setSchedule(schedules)

   if(date){
    generateSlots(date, schedules, id)
   }

  }catch(err){
   console.error(err)
   setSchedule([])
  }
 }

 // ⭐ SAFE SLOT GENERATOR (no infinite loop)
 const generateSlots = async(selectedDate, schedulesOverride=null, docId=null)=>{

  const id = docId || doctorId
  if(!id) return

  const schedules = schedulesOverride || schedule

  const day = new Date(selectedDate)
   .toLocaleDateString("en-US",{weekday:"long"})
   .toUpperCase()

  const daySchedules = schedules.filter(
   s=>s.dayOfWeek?.toUpperCase() === day
  )

  if(daySchedules.length === 0){
   setHasScheduleForDay(false)
   setSlots([])
   return
  }

  setHasScheduleForDay(true)

  let slotList=[]

  daySchedules.forEach(s=>{

   if(!s.startTime || !s.endTime) return

   const start = s.startTime.substring(0,5)
   const end = s.endTime.substring(0,5)

   const duration = Number(s.slotDuration) || 30
   if(duration <= 0) return

   let [sh,sm] = start.split(":").map(Number)
   let [eh,em] = end.split(":").map(Number)

   let current = new Date()
   current.setHours(sh,sm,0,0)

   let finish = new Date()
   finish.setHours(eh,em,0,0)

   let safety=0

   while(current < finish){

    const hh = String(current.getHours()).padStart(2,"0")
    const mm = String(current.getMinutes()).padStart(2,"0")

    slotList.push(`${hh}:${mm}`)

    current = new Date(current.getTime() + duration*60000)

    safety++
    if(safety>200) break
   }

  })

  slotList=[...new Set(slotList)].sort()

  try{
   const res = await API.get(`/appointments/doctor/${id}`)

   const booked=(res.data || [])
    .filter(a=>a.date===selectedDate)
    .map(a=>a.time?.substring(0,5))

   const available=slotList.filter(s=>!booked.includes(s))

   setSlots(available)

  }catch(err){
   console.error(err)
   setSlots(slotList)
  }

 }

 const book = async()=>{

  if(!doctorId || !date || !time){
   alert("Please select doctor, date and time")
   return
  }

  try {

    const formattedDate = new Date(date).toISOString().split("T")[0]

    const formattedTime = new Date(`1970-01-01T${time}`)
      .toTimeString()
      .split(" ")[0]

    await bookAppointment({
      doctorId,
      patientId,
      date: formattedDate,
      time: formattedTime
    })

   alert("Appointment booked successfully. SMS confirmation sent.")

   setTime("")
   generateSlots(date, schedule, doctorId)

  }catch(err){
   console.error(err)
   alert("Booking failed")
  }

 }

 return(

  <Layout>

   <div style={{marginBottom:"30px"}}>

    <h1 style={{marginBottom:"5px"}}>Book Appointment</h1>

    <p style={{color:"#6b7280"}}>
     Schedule a visit with one of our specialists
    </p>

   </div>

   <div style={{
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    gap:"30px",
    marginBottom:"35px"
   }}>

    <Step number="1" text="Select Doctor"/>
    <Step number="2" text="Choose Date"/>
    <Step number="3" text="Pick Time"/>

   </div>

   <div style={{
    maxWidth:"850px",
    margin:"0 auto",
    background:"#ffffff",
    borderRadius:"14px",
    boxShadow:"0 6px 18px rgba(0,0,0,0.08)",
    overflow:"hidden"
   }}>

    <div style={{
     background:"#e6f2f8",
     padding:"22px",
     borderBottom:"1px solid #dbeafe",
     display:"flex",
     alignItems:"center",
     gap:"12px"
    }}>

     <div style={{
      width:"42px",
      height:"42px",
      borderRadius:"10px",
      background:"#cfe8f3",
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      fontSize:"20px"
     }}>
      📅
     </div>

     <div>
      <h3 style={{margin:0}}>Appointment Details</h3>
      <p style={{margin:0,color:"#64748b"}}>
       Fill in the details below to book your appointment
      </p>
     </div>

    </div>

    <div style={{
     padding:"30px",
     display:"flex",
     flexDirection:"column",
     gap:"22px"
    }}>

     <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
      <label style={{fontWeight:"600"}}>Select Doctor</label>

      <select
       value={doctorId}
       onChange={(e)=>{
        const id=e.target.value
        setDoctorId(id)
        setDate("")
        setTime("")
        setSlots([])
        setHasScheduleForDay(false)
        if(id) loadSchedule(id)
       }}
       style={{
        height:"48px",
        padding:"10px",
        borderRadius:"10px",
        border:"1px solid #d1d5db"
       }}
      >
       <option value="">Choose a doctor...</option>

       {doctors.map(d=>(
        <option key={d.id} value={d.id}>
         Dr. {d.name}
        </option>
       ))}
      </select>
     </div>

     <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
      <label style={{fontWeight:"600"}}>Select Date</label>

      <input
       type="date"
       min={new Date().toISOString().split("T")[0]}
       value={date}
       style={{
        height:"48px",
        padding:"10px",
        borderRadius:"10px",
        border:"1px solid #d1d5db"
       }}
       onChange={(e)=>{
        const selected=e.target.value
        setDate(selected)
        setTime("")
        if(schedule.length>0 && doctorId){
         generateSlots(selected, schedule, doctorId)
        }
       }}
      />
     </div>

     {hasScheduleForDay && slots.length>0 && (

      <div>
       <div style={{fontWeight:"600",marginBottom:"10px"}}>
        Select Time Slot
       </div>

       <div style={{
        display:"flex",
        flexWrap:"wrap",
        gap:"10px"
       }}>
        {slots.map((slot,i)=>(
         <button
          key={i}
          onClick={()=>setTime(slot)}
          style={{
           padding:"10px 14px",
           borderRadius:"8px",
           border: time===slot ? "2px solid #2563eb" : "1px solid #ccc",
           background: time===slot ? "#2563eb" : "#fff",
           color: time===slot ? "#fff" : "#333",
           cursor:"pointer"
          }}
         >
          {slot}
         </button>
        ))}
       </div>
      </div>

     )}

     {!hasScheduleForDay && date && (
      <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
       <label style={{fontWeight:"600"}}>Select Time</label>

       <input
        type="time"
        value={time}
        onChange={(e)=>setTime(e.target.value)}
        style={{
         height:"48px",
         padding:"10px",
         borderRadius:"10px",
         border:"1px solid #d1d5db"
        }}
       />
      </div>
     )}

     <button
      disabled={!doctorId || !date || !time}
      onClick={book}
      style={{
       marginTop:"10px",
       alignSelf:"center",
       width:"260px",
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
      Confirm Appointment
     </button>

    </div>

   </div>

  </Layout>

 )
}

function Step({number,text}){
 return(
  <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
   <div style={{
    width:"40px",
    height:"40px",
    borderRadius:"50%",
    background:"#eef2f7",
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    fontWeight:"bold"
   }}>
    {number}
   </div>
   <span>{text}</span>
  </div>
 )
}