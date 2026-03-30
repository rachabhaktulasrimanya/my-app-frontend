import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/axios";
import Layout from "../../components/Layout";
import "../../styles/patient.css";

import EventNoteIcon from "@mui/icons-material/EventNote";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import ListAltIcon from "@mui/icons-material/ListAlt";
import FolderSharedIcon from "@mui/icons-material/FolderShared";
import RateReviewIcon from "@mui/icons-material/RateReview";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import TopDoctors from "../../components/TopDoctors";
function PatientDashboard() {

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0
  });

  useEffect(() => {

    const token = localStorage.getItem("token");
    if (!token) return;

    const decoded = JSON.parse(atob(token.split(".")[1]));
    const patientId = decoded.id;

    API.get(`/appointments/patient/${patientId}`)
      .then(res => {

        const list = res.data;

        const pending = list.filter(a => a.status === "PENDING").length;
        const approved = list.filter(a => a.status === "APPROVED").length;
        const rejected = list.filter(a => a.status === "REJECTED").length;

        setStats({
          total: list.length,
          pending,
          approved,
          rejected
        });

      })
      .catch(err => console.log(err));

  }, []);

  return (

    <Layout>

      <h1 className="page-title">Patient Dashboard</h1>

      {/* DASHBOARD CARDS */}

      <div className="dashboard-grid">

        <div className="dashboard-card blue">
          <div className="card-icon">
            <EventNoteIcon style={{ fontSize: 42 }} />
          </div>
          <h3>Total Appointments</h3>
          <h1>{stats.total}</h1>
        </div>

        <div className="dashboard-card orange">
          <div className="card-icon">
            <HourglassEmptyIcon style={{ fontSize: 42 }} />
          </div>
          <h3>Pending</h3>
          <h1>{stats.pending}</h1>
        </div>

        <div className="dashboard-card green">
          <div className="card-icon">
            <CheckCircleIcon style={{ fontSize: 42 }} />
          </div>
          <h3>Approved</h3>
          <h1>{stats.approved}</h1>
        </div>

        <div className="dashboard-card red">
          <div className="card-icon">
            <CancelIcon style={{ fontSize: 42 }} />
          </div>
          <h3>Rejected</h3>
          <h1>{stats.rejected}</h1>
        </div>

      </div>


      {/* QUICK ACTIONS */}

      <h2 className="section-title">Quick Actions</h2>

      <div className="quick-actions">

        <Link to="/patient/book" className="action-card">
          <EventAvailableIcon className="action-icon"/>
          <h3>Book Appointment</h3>
          <p>Schedule a visit with your doctor</p>
        </Link>

        <Link to="/patient/appointments" className="action-card">
          <ListAltIcon className="action-icon"/>
          <h3>View My Appointments</h3>
          <p>See all your scheduled visits</p>
        </Link>

        <Link to="/patient/medical-records" className="action-card">
          <FolderSharedIcon className="action-icon"/>
          <h3>Medical Records</h3>
          <p>Access your health documents</p>
        </Link>

        <Link to="/patient/review" className="action-card">
          <RateReviewIcon className="action-icon"/>
          <h3>Add Review</h3>
          <p>Share feedback about doctors</p>
        </Link>

        <Link to="/patient/upload-record" className="action-card">
          <UploadFileIcon className="action-icon"/>
          <h3>Upload Record</h3>
          <p>Upload medical reports</p>
        </Link>

      </div>
      <TopDoctors/>

    </Layout>

  );
}

export default PatientDashboard;