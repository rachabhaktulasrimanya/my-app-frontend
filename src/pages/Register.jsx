import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { TextField, Button, Typography, Box } from "@mui/material"
import API from "../api/axios"
import "../styles/login.css"

/* ADD THESE */
import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

function Register(){

 const [name,setName] = useState("")
 const [email,setEmail] = useState("")
 const [password,setPassword] = useState("")
 const [phone,setPhone] = useState("")
 const [showPassword,setShowPassword] = useState(false)

 const navigate = useNavigate()

 const register = async () => {

  try{

   await API.post("/auth/register",{
    name,
    email,
    password,
    phone
   })

   alert("Registration successful")

   navigate("/login")

  }
  catch(err){

   alert("Registration failed")

  }

 }

 return(

<>
<Navbar/>

<div className="login-wrapper">

  {/* LEFT SIDE PANEL */}

  <div className="login-left">

  

  <h1>
    Join Our <br/>
    Healthcare <br/>
    Community
  </h1>

   <p className="hero-text">
    Create your account and start managing your healthcare
    journey with ease.
   </p>

   <div className="feature-grid">

    <div className="feature-box">
     ✔ Book appointments online 24/7
    </div>

    <div className="feature-box">
     ✔ Access medical records anytime
    </div>

    <div className="feature-box">
     ✔ Get appointment reminders
    </div>

    <div className="feature-box">
     ✔ Connect with top doctors
    </div>

   </div>

  </div>


  {/* RIGHT SIDE REGISTER FORM */}

  <div className="login-right">

   <div className="login-card">

    <Typography variant="h4" className="login-title">
      Create Account
    </Typography>

    <Typography className="login-subtitle">
      Register as a new patient
    </Typography>

    <Box className="login-form">

      <TextField
       label="Full Name"
       placeholder="Enter your full name"
       value={name}
       onChange={(e)=>setName(e.target.value)}
       fullWidth
       margin="normal"
      />

      <TextField
       label="Email"
       placeholder="Enter your email"
       value={email}
       onChange={(e)=>setEmail(e.target.value)}
       fullWidth
       margin="normal"
      />

      <TextField
       label="Phone Number"
       placeholder="Enter phone number"
       value={phone}
       onChange={(e)=>setPhone(e.target.value)}
       fullWidth
       margin="normal"
      />

      <div style={{position:"relative"}}>

       <TextField
        label="Password"
        type={showPassword ? "text" : "password"}
        placeholder="Create a password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
        fullWidth
        margin="normal"
       />

       <span
        style={{
         position:"absolute",
         right:"15px",
         top:"45%",
         cursor:"pointer"
        }}
        onClick={()=>setShowPassword(!showPassword)}
       >
        {showPassword ? "🙈" : "👁"}
       </span>

      </div>

      <Button
       variant="contained"
       fullWidth
       className="login-btn"
       onClick={register}
       sx={{marginTop:"20px"}}
      >
       Create Account →
      </Button>

      <Typography align="center" sx={{marginTop:"20px"}}>

        Already have an account?

        <Link to="/login" style={{marginLeft:"5px"}}>
         Sign in
        </Link>

      </Typography>

    </Box>

   </div>

  </div>

</div>

<Footer/>
</>

 )

}

export default Register