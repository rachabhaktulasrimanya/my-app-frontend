import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { addSchedule } from "../../api/scheduleApi";
import API from "../../api/axios";
import { jwtDecode } from "jwt-decode";

function DoctorSchedule() {

  const token = localStorage.getItem("token");
  const decoded = jwtDecode(token);
  const doctorId = decoded.id;

  const [form, setForm] = useState({
    doctorId: doctorId,
    dayOfWeek: "Monday",
    startTime: "",
    endTime: "",
    slotDuration: 30
  });

  const [schedules, setSchedules] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Load schedules
  const loadSchedules = async () => {
    try {
      const res = await API.get(`/schedule/doctor/${doctorId}`);
      setSchedules(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadSchedules();
  }, [doctorId]);

  // Save / Update schedule
  const submit = async (e) => {

    e.preventDefault();

    try {

      const payload = {
        ...form,
        dayOfWeek: form.dayOfWeek.toUpperCase()
      };

      if (editingId) {

        await API.put(
          `/schedule/${editingId}`,
          payload,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        alert("Schedule updated successfully");
        setEditingId(null);

      } else {

        await addSchedule(payload);
        alert("Schedule saved successfully");

      }

      setForm({
        doctorId: doctorId,
        dayOfWeek: "Monday",
        startTime: "",
        endTime: "",
        slotDuration: 30
      });

      loadSchedules();

    } catch (err) {

      console.error(err);
      alert("Failed to save schedule");

    }

  };

  // Edit schedule
  const editSchedule = (schedule) => {

    setEditingId(schedule.id);

    setForm({
      doctorId: schedule.doctorId,
      dayOfWeek: schedule.dayOfWeek,
      startTime: schedule.startTime,
      endTime: schedule.endTime,
      slotDuration: schedule.slotDuration
    });

  };

  // Delete schedule
  const deleteSchedule = async (id) => {

    if (!window.confirm("Delete this schedule?")) return;

    try {

      await API.delete(
        `/schedule/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Schedule deleted");
      loadSchedules();

    } catch (err) {

      console.error(err);
      alert("Delete failed");

    }

  };

  return (

    <Layout>

      {/* HEADER CARD */}

      <div style={headerCard}>

        <div style={{display:"flex",alignItems:"center",gap:"15px"}}>

          <div style={headerIcon}>
            📅
          </div>

          <div>

            <h1 style={{margin:0}}>My Schedule</h1>

            <p style={{margin:"5px 0 0",opacity:0.9}}>
              Manage your weekly availability for patient appointments
            </p>

          </div>

        </div>

      </div>


      {/* FORM CARD */}

      <div style={formCard}>

        <form onSubmit={submit} style={{display:"grid",gap:"18px"}}>

          <select
            name="dayOfWeek"
            value={form.dayOfWeek}
            onChange={handleChange}
            style={inputStyle}
          >
            <option>Monday</option>
            <option>Tuesday</option>
            <option>Wednesday</option>
            <option>Thursday</option>
            <option>Friday</option>
          </select>

          <input
            type="time"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <input
            type="time"
            name="endTime"
            value={form.endTime}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <input
            type="number"
            name="slotDuration"
            placeholder="Slot Duration"
            value={form.slotDuration}
            onChange={handleChange}
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            {editingId ? "Update Schedule" : "Save Schedule"}
          </button>

        </form>

      </div>


      {/* Saved schedules */}

      <h2 style={{ marginTop: "40px" }}>Saved Schedules</h2>

      <table className="schedule-table">

        <thead>
          <tr>
            <th>Day</th>
            <th>Start</th>
            <th>End</th>
            <th>Slot</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {schedules.length === 0 ? (

            <tr>
              <td colSpan="5">No schedules found</td>
            </tr>

          ) : (

            schedules.map((s) => (

              <tr key={s.id}>

                <td>{s.dayOfWeek}</td>
                <td>{s.startTime}</td>
                <td>{s.endTime}</td>
                <td>{s.slotDuration} mins</td>

                <td>

                  <button
                    type="button"
                    className="edit-btn"
                    onClick={() => editSchedule(s)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => deleteSchedule(s.id)}
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>


      {/* Weekly Visual Schedule */}

      <h2 style={{ marginTop: "40px" }}>Weekly Schedule</h2>

      <div className="calendar-grid">

        {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map(day => {

          const daySchedules = schedules.filter(
            s => s.dayOfWeek === day || s.dayOfWeek === day.toUpperCase()
          );

          return (

            <div key={day} className="calendar-day">

              <h3>{day}</h3>

              {daySchedules.length === 0 ? (

                <p>No schedule</p>

              ) : daySchedules.map(s => (

                <div key={s.id} className="calendar-slot">
                  {s.startTime} - {s.endTime}
                </div>

              ))}

            </div>

          );

        })}

      </div>

    </Layout>

  );

}


/* STYLES */

const headerCard = {
  background:"linear-gradient(90deg,#1d9bf0,#2dd4bf)",
  padding:"35px",
  borderRadius:"18px",
  color:"white",
  marginBottom:"30px"
};

const headerIcon = {
  background:"rgba(255,255,255,0.2)",
  padding:"12px",
  borderRadius:"12px",
  fontSize:"20px"
};

const formCard = {
  background:"#fff",
  padding:"35px",
  borderRadius:"16px",
  boxShadow:"0 10px 25px rgba(0,0,0,0.05)",
  maxWidth:"900px",
  marginBottom:"30px"
};

const inputStyle = {
  padding:"12px",
  borderRadius:"10px",
  border:"1px solid #d1d5db",
  fontSize:"14px",
  width:"100%"
};

const buttonStyle = {
  background:"#2563eb",
  color:"#fff",
  border:"none",
  padding:"14px",
  borderRadius:"10px",
  fontSize:"16px",
  fontWeight:"600",
  cursor:"pointer"
};

export default DoctorSchedule;