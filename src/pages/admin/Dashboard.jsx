import { useEffect,useState } from "react"
import API from "../../api/axios"
import Sidebar from "../../components/Sidebar"

function Dashboard(){

 const [stats,setStats] = useState({})

 const fetchStats = async ()=>{

  const res = await API.get("/admin/stats")

  setStats(res.data)

 }

 useEffect(()=>{
  fetchStats()
 },[])

 const layout={display:"flex"}
 const content={marginLeft:"220px",padding:"30px"}

 return(

  <div style={layout}>

   <Sidebar/>

   <div style={content}>

    <h1>Dashboard</h1>

    <h3>Total Doctors: {stats.totalDoctors}</h3>
    <h3>Total Patients: {stats.totalPatients}</h3>
    <h3>Total Appointments: {stats.totalAppointments}</h3>

   </div>

  </div>

 )

}

export default Dashboard