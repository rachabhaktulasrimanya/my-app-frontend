import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { jwtDecode } from "jwt-decode";
import "../styles/login.css";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login(){

 const navigate = useNavigate();

 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");
 const [showPassword,setShowPassword] = useState(false);
 const [loading,setLoading] = useState(false);
 const [remember,setRemember] = useState(false);

 const handleSubmit = async (e) => {

 e.preventDefault();
 setLoading(true);

 try {

  const res = await API.post("/auth/login", {
   email,
   password
  });

  const token = res.data.token;

  const decoded = jwtDecode(token);

  const userData = {
   id: decoded.id,      // ✅ FIXED
   name: decoded.sub,   // ✅ email from subject
   role: decoded.role
  };

  localStorage.setItem("user", JSON.stringify(userData));
  localStorage.setItem("token", token);

  if (decoded.role === "ADMIN") {
   navigate("/admin");
  }
  else if (decoded.role === "DOCTOR") {
   navigate("/doctor");
  }
  else {
   navigate("/patient");
  }

 } catch (err) {
  alert(err.response?.data?.message || "Invalid credentials");
 }

 setLoading(false);
};

 return(

<>
 <Navbar/>

 <div className="login-wrapper">

  <div className="login-left">

   <div className="brand">
    <div className="logo-box">🩺</div>
    <span className="brand-text">MediCare</span>
   </div>

   <h1>
    Your Health,<br/>
    Our Priority
   </h1>

   <p className="hero-text">
    Experience seamless healthcare management with our
    modern appointment system. Book appointments,
    manage records, and connect with doctors effortlessly.
   </p>

   <div className="feature-grid">
    <div className="feature-box">❤️ Quality Care</div>
    <div className="feature-box">⚡ 24/7 Service</div>
    <div className="feature-box">🔒 Secure Data</div>
    <div className="feature-box">📅 Easy Booking</div>
   </div>

  </div>

  <div className="login-right">

   <div className="login-card">

    <h1 className="login-title">Welcome Back</h1>

    <p className="login-subtitle">
     Sign in to access your dashboard
    </p>

    <form onSubmit={handleSubmit}>

     <label>Email</label>
     <div className="input-box">
      <input
       type="email"
       placeholder="you@example.com"
       value={email}
       onChange={(e)=>setEmail(e.target.value)}
       required
      />
     </div>

     <label>Password</label>
     <div className="input-box password-box">

      <input
       type={showPassword ? "text" : "password"}
       placeholder="Enter password"
       value={password}
       onChange={(e)=>setPassword(e.target.value)}
       required
      />

      <span
       className="show-password"
       onClick={()=>setShowPassword(!showPassword)}
      >
       {showPassword ? "🙈" : "👁"}
      </span>

     </div>

     <div className="remember">
      <label>
       <input
        type="checkbox"
        checked={remember}
        onChange={()=>setRemember(!remember)}
       />
       Remember me
      </label>
     </div>

     <button
      className="login-btn"
      disabled={loading}
     >
      {loading ? <div className="loader"></div> : "Sign In"}
     </button>

    </form>

    <p className="register-text">
     Don't have an account?
     <span onClick={()=>navigate("/register")}>
      Register here
     </span>
    </p>

   </div>

  </div>

 </div>

 <Footer/>

</>

 );

}

export default Login;