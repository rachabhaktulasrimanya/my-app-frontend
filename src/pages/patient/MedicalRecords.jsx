import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { getPatientRecords } from "../../api/medicalApi";
import { useNavigate } from "react-router-dom";
//import BackButton from "../../components/BackButton";
import { jwtDecode } from "jwt-decode"; // ✅ added

function MedicalRecords() {

  const navigate = useNavigate();
  const [records, setRecords] = useState([]);

  // Pagination state
  const [currentPage,setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  useEffect(() => {
    loadRecords();
  }, []);

  const loadRecords = async () => {

    // ❌ old code
    // const id = localStorage.getItem("userId");

    // ✅ FIX: get id from JWT token
    const token = localStorage.getItem("token");

    if (!token) {
      console.error("User ID missing");
      return;
    }

    let id;

    try{
      const decoded = jwtDecode(token);
      id = decoded.id;
    }
    catch(err){
      console.error("Token decode error:",err);
      return;
    }

    if (!id) {
      console.error("User ID missing");
      return;
    }

    try {

      const res = await getPatientRecords(id);
      setRecords(res.data);

    } catch (err) {

      console.error("Error loading records:", err);

    }

  };

  // Pagination logic
  const indexOfLast = currentPage * recordsPerPage;
  const indexOfFirst = indexOfLast - recordsPerPage;
  const currentRecords = records.slice(indexOfFirst,indexOfLast);

  const totalPages = Math.ceil(records.length / recordsPerPage);

  return (

    <Layout>

        

      <h1 className="page-title">Medical Records</h1>

      <div className="table-container">

        {records.length === 0 ? (

          <div className="empty">
            No medical records uploaded
          </div>

        ) : (

          <table className="records-table">

            <thead>
              <tr>
                <th>ID</th>
                <th>File</th>
                <th>Date</th>
                <th>Download</th>
              </tr>
            </thead>

            <tbody>

              {currentRecords.map((r) => (
                <tr key={r.id}>

                  <td>{r.id}</td>
                  <td>{r.fileName}</td>
                  <td>{r.uploadDate}</td>

                  <td>

                    <button
                      className="btn-download"
                      onClick={() =>
                        window.open(
                          `http://localhost:8080/api/medical-records/download/${r.id}`
                        )
                      }
                    >
                      Download
                    </button>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        )}

      </div>

      {/* Pagination */}
      <div style={{display:"flex",justifyContent:"center",marginTop:"20px",gap:"10px"}}>

        <button
         disabled={currentPage===1}
         onClick={()=>setCurrentPage(currentPage-1)}
        >
         Previous
        </button>

        <span>
         Page {currentPage} of {totalPages || 1}
        </span>

        <button
         disabled={currentPage===totalPages || totalPages===0}
         onClick={()=>setCurrentPage(currentPage+1)}
        >
         Next
        </button>

      </div>

    </Layout>

  );

}

export default MedicalRecords;