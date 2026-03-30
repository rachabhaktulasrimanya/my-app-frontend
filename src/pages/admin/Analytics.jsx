import Layout from "../../components/Layout";
import { useEffect, useState } from "react";
import { getAnalytics } from "../../api/analyticsApi";

import {
 BarChart,
 Bar,
 XAxis,
 YAxis,
 Tooltip,
 CartesianGrid,
 PieChart,
 Pie,
 Cell,
 Legend
} from "recharts";

function Analytics(){

 const [barData,setBarData] = useState([]);
 const [pieData,setPieData] = useState([]);

 const [stats,setStats] = useState({
  total:0,
  completed:0,
  doctors:0,
  patients:0
 });

 useEffect(()=>{

  getAnalytics()
  .then(res=>{

   const data = res.data;

   const total = data.totalAppointments || 0;
   const completed = data.completedAppointments || 0;
   const pending = data.pendingAppointments || 0;
   const approved = data.approvedAppointments || 0;
   const rejected = data.rejectedAppointments || 0;

   setStats({
    total,
    completed,
    doctors:data.totalDoctors || 0,
    patients:data.totalPatients || 0
   });

   setBarData([
    { name:"Total", value:total },
    { name:"Completed", value:completed },
    { name:"Pending", value:pending }
   ]);

   setPieData([
    { name:"Approved", value:approved },
    { name:"Completed", value:completed },
    { name:"Pending", value:pending },
    { name:"Rejected", value:rejected }
   ]);

  })
  .catch(err=>{
   console.error("Analytics error:",err);
  });

 },[]);

 const BAR_COLORS = ["#3b82f6","#10b981","#f59e0b"];
 const PIE_COLORS = ["#10b981","#3b82f6","#f59e0b","#ef4444"];

 return(

  <Layout>

   <h1 className="page-title">Analytics Dashboard</h1>

   <p style={{color:"#6b7280",marginBottom:"20px"}}>
    Hospital performance insights
   </p>

   {/* STAT CARDS */}

   <div style={{
    display:"grid",
    gridTemplateColumns:"repeat(4,1fr)",
    gap:"20px",
    marginBottom:"40px"
   }}>

    <StatCard title="Total Appointments" value={stats.total} color="#0ea5e9"/>
    <StatCard title="Completed" value={stats.completed} color="#10b981"/>
    <StatCard title="Doctors" value={stats.doctors} color="#8b5cf6"/>
    <StatCard title="Patients" value={stats.patients} color="#f97316"/>

   </div>


   {/* CHARTS */}

   <div style={{
    display:"grid",
    gridTemplateColumns:"1fr 1fr",
    gap:"30px"
   }}>

    {/* BAR CHART */}

    <div style={chartCard}>

     <h3>📈 Appointment Overview</h3>

     <BarChart width={520} height={300} data={barData}>

      <CartesianGrid strokeDasharray="3 3"/>

      <XAxis dataKey="name"/>

      <YAxis/>

      <Tooltip/>

      <Bar dataKey="value">

       {barData.map((entry,index)=>(
        <Cell
         key={index}
         fill={BAR_COLORS[index % BAR_COLORS.length]}
        />
       ))}

      </Bar>

     </BarChart>

    </div>


    {/* PIE CHART */}

    <div style={chartCard}>

     <h3>📊 Status Distribution</h3>

     <PieChart width={420} height={300}>

      <Pie
       data={pieData}
       dataKey="value"
       nameKey="name"
       cx="50%"
       cy="50%"
       innerRadius={70}
       outerRadius={110}
       label
      >

       {pieData.map((entry,index)=>(
        <Cell
         key={index}
         fill={PIE_COLORS[index % PIE_COLORS.length]}
        />
       ))}

      </Pie>

      <Tooltip/>

      <Legend/>

     </PieChart>

    </div>

   </div>

  </Layout>

 );

}


/* STAT CARD */

function StatCard({title,value,color}){

 return(

  <div style={{
   background:color,
   color:"#fff",
   padding:"25px",
   borderRadius:"12px",
   boxShadow:"0 6px 16px rgba(0,0,0,0.08)"
  }}>

   <h4 style={{marginBottom:"10px"}}>{title}</h4>

   <h1>{value}</h1>

  </div>

 );

}


/* CHART CARD */

const chartCard = {
 background:"#fff",
 padding:"25px",
 borderRadius:"12px",
 boxShadow:"0 6px 16px rgba(0,0,0,0.05)"
};

export default Analytics;