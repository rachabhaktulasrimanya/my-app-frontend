import Sidebar from "./Sidebar"
import { jwtDecode } from "jwt-decode"

function Layout({ children }) {

 const token = localStorage.getItem("token")

 let role = ""
 let email = ""

 if(token){
  try{

   const decoded = jwtDecode(token)

   role = decoded.role || ""
   email=decoded.email || decoded.sub ||""

  }
  catch(err){
   console.error("Token decode error:",err)
  }
 }

 const initial = email ? email.charAt(0).toUpperCase() : "U"

 const container = {
  display: "flex",
  minHeight: "100vh",
  background: "#f5f7fb"
 }

 const main = {
  flex: 1,
  display: "flex",
  flexDirection: "column"
 }

const header = {
  height: "80px",
  background: "rgba(255,255,255,0.6)",
  backdropFilter: "blur(14px)",
  WebkitBackdropFilter: "blur(14px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: "0 40px",
  borderBottom: "1px solid rgba(255,255,255,0.3)",
  boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
  position: "sticky",
  top: 0,
  zIndex: 100
}

const profileCard = {
  display: "flex",
  alignItems: "center",
  gap: "14px",
  background: "rgba(255,255,255,0.45)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  padding: "12px 20px",
  borderRadius: "18px",
  border: "1px solid rgba(255,255,255,0.4)",
  boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
  transition: "0.3s",
  cursor: "pointer"
}

 const avatar = {
  width: "42px",
  height: "42px",
  borderRadius: "50%",
  background: "linear-gradient(135deg,#3b82f6,#06b6d4)",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold",
  fontSize: "18px"
 }

 const nameStyle = {
  fontWeight: "600",
  fontSize: "15px"
 }

 const roleStyle = {
  fontSize: "12px",
  color: "#6b7280",
  textTransform: "uppercase"
 }

 const content = {
  flex: 1,
  padding: "40px",
  overflow: "auto"
 }

 return (

  <div style={container}>

   <Sidebar />

   <div style={main}>

    {/* HEADER PROFILE */}

    <div style={header}>

     <div
  style={profileCard}
  onMouseEnter={(e)=>{
   e.currentTarget.style.transform="translateY(-2px)"
   e.currentTarget.style.boxShadow="0 16px 40px rgba(0,0,0,0.12)"
  }}
  onMouseLeave={(e)=>{
   e.currentTarget.style.transform="translateY(0)"
   e.currentTarget.style.boxShadow="0 12px 30px rgba(0,0,0,0.08)"
  }}
 >

  <div style={avatar}>{initial}</div>

  <div>
   <div style={nameStyle}>{email}</div>
   <div style={roleStyle}>{role}</div>
  </div>

 </div>

</div>

    <div style={content}>
     {children}
    </div>

   </div>

  </div>

 )

}

export default Layout