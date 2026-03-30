import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {

 return(

 <div className="home">

  {/* NAVBAR */}

  <nav className="navbar">

   <div className="logo">
  <div className="logo-icon">♡</div>
  <span className="logo-text">MediCare</span>
</div>
   <div className="nav-links">

    <Link to="/" className="nav-btn">
        Home
    </Link>

    <Link to="/login" className="nav-btn">
        Log In
    </Link>

    <Link to="/register" className="nav-btn">
        Sign Up
    </Link>

    </div>

  </nav>


  {/* HERO SECTION */}

  <section className="hero">

   <div className="hero-text">

    <h1>
     Healthcare Made <br/>
     Simple & Digital
    </h1>

    <p>
     Book appointments, manage records, and connect with
     top doctors — all in one modern platform.
    </p>


   </div>

  </section>


  {/* FEATURES */}

  <section id="features" className="features">

   <h2>Everything You Need</h2>
   <p>A comprehensive platform designed for modern hospital management.</p>

   <div className="feature-grid">

    <div className="feature-card">
     📅
     <h3>Easy Scheduling</h3>
     <p>Book appointments with top doctors in just a few clicks.</p>
    </div>

    <div className="feature-card">
     🔒
     <h3>Secure Records</h3>
     <p>Upload and manage medical documents securely.</p>
    </div>

    <div className="feature-card">
     ⭐
     <h3>Doctor Reviews</h3>
     <p>Read verified ratings to find the right doctor.</p>
    </div>

    <div className="feature-card">
     🔔
     <h3>SMS Notifications</h3>
     <p>Get instant SMS alerts when appointments update.</p>
    </div>

    <div className="feature-card">
     📄
     <h3>Digital Records</h3>
     <p>Access your complete medical history anytime.</p>
    </div>

    <div className="feature-card">
     👥
     <h3>Role Based Access</h3>
     <p>Dashboards for patients, doctors and admins.</p>
    </div>

   </div>

  </section>


  {/* CTA */}

  <section className="cta">

   <h2>Ready to Get Started?</h2>

   <p>
    Join thousands of patients who trust MediCare
    for their healthcare needs.
   </p>

   <Link to="/register" className="cta-btn">
    Create Your Account
   </Link>

  </section>


  {/* FOOTER */}

  <footer className="footer">

   <div className="footer-grid">

    <div>
     <h3>MediCare</h3>
     <p>Modern hospital management for better healthcare outcomes.</p>
    </div>

    <div>
     <h4>Services</h4>
     <p>Appointment Booking</p>
     <p>Medical Records</p>
     <p>Doctor Reviews</p>
     <p>SMS Notifications</p>
    </div>

    <div>
     <h4>Company</h4>
     <p>About Us</p>
     <p>Careers</p>
     <p>Contact</p>
     <p>Privacy Policy</p>
    </div>

    <div>
     <h4>Contact</h4>
     <p>support@medicare.com</p>
     <p>+1 (555) 123-4567</p>
     <p>123 Health Ave</p>
    </div>

   </div>

   <p className="copyright">
    © 2026 MediCare. All rights reserved.
   </p>

  </footer>

 </div>

 )

}

export default Home