import Layout from "../../components/Layout"
import { useEffect, useState } from "react";

import {
  Table, TableBody, TableCell, TableHead, TableRow,
  Select, MenuItem, Pagination, TableContainer, Paper
} from "@mui/material";

import Loader from "../../components/Loader";
import StatusChip from "../../components/StatusChip";

import {
  getAppointmentsPage,
  getAppointmentsByStatus
} from "../../api/appointmentApi";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PersonIcon from "@mui/icons-material/Person";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";

export default function Appointments() {

  const [appointments, setAppointments] = useState([]);
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const size = 10;

  useEffect(() => {
    loadAppointments();
  }, [page, status]);

  const loadAppointments = async () => {

    setLoading(true);

    try {

      let res;

      if (status === "ALL") {
        res = await getAppointmentsPage(page - 1, size);
        setAppointments(res.data.content);
      } else {
        res = await getAppointmentsByStatus(status);
        setAppointments(res.data);
      }

    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <Layout>
        <Loader />
      </Layout>
    );
  }

  /* Stats (UI only, no logic change) */

  const total = appointments.length;
  const pending = appointments.filter(a => a.status === "PENDING").length;
  const approved = appointments.filter(a => a.status === "APPROVED").length;
  const completed = appointments.filter(a => a.status === "COMPLETED").length;

  return (

    <Layout>

      {/* HEADER */}

      <div className="appointments-header">

        <div className="appointments-title">

          <div className="appointments-icon">
            <CalendarMonthIcon/>
          </div>

          <div>
            <h2>Appointments</h2>
            <p>Manage and monitor all patient appointments</p>
          </div>

        </div>

      </div>


      {/* STATS CARDS */}

      <div className="appointment-stats">

        <div className="stat-card">
          <CalendarMonthIcon/>
          <h2>{total}</h2>
          <p>Total</p>
        </div>

        <div className="stat-card">
          <AccessTimeIcon/>
          <h2>{pending}</h2>
          <p>Pending</p>
        </div>

        <div className="stat-card">
          <EventAvailableIcon/>
          <h2>{approved}</h2>
          <p>Approved</p>
        </div>

        <div className="stat-card">
          <CalendarMonthIcon/>
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>

      </div>


      {/* FILTER + SEARCH */}

      <div style={{
        display:"flex",
        gap:"20px",
        marginBottom:"20px"
      }}>

        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          size="small"
        >
          <MenuItem value="ALL">All</MenuItem>
          <MenuItem value="PENDING">Pending</MenuItem>
          <MenuItem value="APPROVED">Approved</MenuItem>
          <MenuItem value="REJECTED">Rejected</MenuItem>
          <MenuItem value="COMPLETED">Completed</MenuItem>
        </Select>

        <input
          type="text"
          placeholder="Search patient / doctor / date"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding:"8px",
            width:"300px",
            border:"1px solid #ccc",
            borderRadius:"6px"
          }}
        />

      </div>


      {/* TABLE */}

      <TableContainer component={Paper}>

        <Table>

          <TableHead>

            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Patient</TableCell>
              <TableCell>Doctor</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Time</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>

          </TableHead>

          <TableBody>

            {appointments
              .filter((a) =>
                a.patient?.name?.toLowerCase().includes(search.toLowerCase()) ||
                a.doctor?.name?.toLowerCase().includes(search.toLowerCase()) ||
                a.date?.includes(search)
              )
              .map((a) => (

                <TableRow key={a.id}>
                  <TableCell>
                    <strong>{a.id}</strong></TableCell>

                  <TableCell>

                    <div className="table-user">

                      <div className="user-avatar">
                        <PersonIcon/>
                      </div>

                      {a.patient?.name}

                    </div>

                  </TableCell>

                  <TableCell>

                    <div className="table-user">

                      <div className="doctor-avatar">
                        <MedicalServicesIcon/>
                      </div>

                      {a.doctor?.name}

                    </div>

                  </TableCell>

                  <TableCell>

                    <div className="date-time">
                      <CalendarMonthIcon className="table-icon"/>
                      {a.date}
                    </div>

                  </TableCell>

                  <TableCell>

                    <div className="date-time">
                      <AccessTimeIcon className="table-icon"/>
                      {a.time}
                    </div>

                  </TableCell>

                  <TableCell>
                    <StatusChip status={a.status} />
                  </TableCell>

                </TableRow>

              ))}

          </TableBody>

        </Table>

      </TableContainer>

      <Pagination
        sx={{ mt: 3 }}
        count={10}
        page={page}
        onChange={(e, v) => setPage(v)}
      />

    </Layout>

  );
}