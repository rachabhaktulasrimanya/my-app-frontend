import "../styles/footer.css";

function Footer(){

 return(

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

 )

}

export default Footer