import { useEffect, useState } from "react";
import API from "../../api/axios";
import Layout from "../../components/Layout";
import { Pagination } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { confirmAction } from "../../utils/alerts";
function Doctors() {

  const [doctors, setDoctors] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [specialization, setSpecialization] = useState("");
  
  const [searchSpec, setSearchSpec] = useState("");
  const [page, setPage] = useState(1);
  const size = 5;
  const [totalPages,setTotalPages] = useState(1);

  const fetchDoctors = async () => {
  try {
    const res = await API.get(`/doctors/search?page=${page-1}&size=${size}`);
    setDoctors(res.data.content);
    setTotalPages(res.data.totalPages);
  } catch (error) {
    console.error(error);
    alert("Failed to fetch doctors");
  }
};

  useEffect(() => {

  if(searchSpec){
    searchDoctors();
  }else{
    fetchDoctors();
  }

}, [page]);

  const searchDoctors = async () => {

  try {

    const res = await API.get(
      `/doctors/search?specialization=${searchSpec}&page=${page-1}&size=${size}`
    );

    setDoctors(res.data.content);
    setTotalPages(res.data.totalPages);

  } catch (error) {

    console.error(error);
    alert("Search failed");

  }

};

  const addDoctor = async () => {

    if (!name || !email || !specialization) {
      alert("Please fill all fields");
      return;
    }

    const defaultPassword = "doctor123";

    try {

      await API.post("/doctors", {
        name,
        email,
        specialization,
        password: defaultPassword
      });

      alert(`Doctor created!\nEmail: ${email}\nPassword: ${defaultPassword}`);

      setName("");
      setEmail("");
      setSpecialization("");

      fetchDoctors();

    } catch (error) {
      console.error(error);
      alert("Error adding doctor");
    }

  };

  const deleteDoctor = async (id) => {

  const confirmed = await confirmAction("Delete this doctor?");

  if(!confirmed) return;  

    try {

      await API.delete(`/doctors/${id}`);

      setDoctors(doctors.filter(doc => doc.id !== id));

    } catch (error) {

      console.error(error);
      alert("Delete failed");

    }

  };

  

  return (

    <Layout>

      {/* HEADER */}

      <div style={headerCard}>
        <div style={{display:"flex",alignItems:"center",gap:"15px"}}>
          <div style={headerIcon}>👨‍⚕️</div>
          <div>
            <h1 style={{margin:0}}>Doctors Management</h1>
            <p style={{margin:"5px 0 0",opacity:0.9}}>
              Manage your medical staff
            </p>
          </div>
        </div>
      </div>


      {/* ADD DOCTOR */}

      <div className="form-card">

        <h2>Add Doctor</h2>

        <div className="form-row">

          <input
            placeholder="Doctor Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            placeholder="Specialization"
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
          />

        </div>

        <button className="primary-btn" onClick={addDoctor}>
          Add Doctor
        </button>

      </div>


      {/* SEARCH */}

      <div className="search-box">

        <input
          placeholder="Search Specialization"
          value={searchSpec}
          onChange={(e) => setSearchSpec(e.target.value)}
        />

        <button className="primary-btn" onClick={searchDoctors}>
          Search
        </button>

        <button className="secondary-btn" onClick={fetchDoctors}>
          Reset
        </button>

      </div>


      {/* TABLE */}

      <div className="table-container">

        <table className="records-table">

          <thead>

            <tr>
              <th>ID</th>
              <th>Doctor</th>
              <th>Email</th>
              <th>Specialization</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {doctors.map((doc) => (

              <tr key={doc.id}>

                <td>#{doc.id}</td>

                {/* Doctor column */}

                <td>

                  <div style={doctorCell}>

                    <div style={avatar}>
                      <PersonIcon style={{fontSize:"20px"}} />
                    </div>

                    <span>Dr. {doc.name}</span>

                  </div>

                </td>

                <td>{doc.email}</td>

                {/* specialization badge */}

                <td>
                  <span style={badge}>
                    {doc.specialization}
                  </span>
                </td>

                {/* delete icon */}

                <td>

                  <DeleteOutlineIcon
                    style={deleteIcon}
                    onClick={() => deleteDoctor(doc.id)}
                  />

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


      <Pagination
        count={totalPages}
        page={page}
        onChange={(e, v) => setPage(v)}
        sx={{ mt: 3 }}
      />

    </Layout>

  );

}


/* HEADER */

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
  fontSize:"22px"
};


/* TABLE STYLES */

const doctorCell = {
  display:"flex",
  alignItems:"center",
  gap:"12px"
};

const avatar = {
  width:"38px",
  height:"38px",
  borderRadius:"10px",
  background:"#dbeafe",
  display:"flex",
  alignItems:"center",
  justifyContent:"center",
  color:"#0284c7"
};

const badge = {
  background:"#e0f2fe",
  color:"#0284c7",
  padding:"6px 14px",
  borderRadius:"20px",
  fontSize:"13px",
  fontWeight:"500"
};

const deleteIcon = {
  color:"#ef4444",
  cursor:"pointer"
};

export default Doctors;