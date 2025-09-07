/* import { useParams } from "react-router-dom";
import axios from "axios";


export default function Export() {
  const { imageId, role } = useParams();

  const handleExport = () => {
    axios
      .get(`${process.env.REACT_APP_API_URL}/api/feedback/${imageId}/${role}`)
      .then((res) => {
        const data = JSON.stringify(res.data, null, 2);
        const blob = new Blob([data], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${role}-feedback.json`;
        a.click();
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <h1>Export Feedback</h1>
      <button onClick={handleExport}>Download JSON Report</button>
    </div>
  );
}
 */
import { useParams } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

export default function Export() {
  const { imageId, role } = useParams();
  const [loading, setLoading] = useState(false);

  const handleExport = () => {
    setLoading(true);
    axios
      .get(`${process.env.REACT_APP_API_URL}/api/feedback/${imageId}/${role}`)
      .then((res) => {
        const data = JSON.stringify(res.data, null, 2);
        const blob = new Blob([data], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${role}-feedback.json`;
        a.click();
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to export feedback.");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="page-container">
      <h1 className="title">Export Feedback</h1>
      <div className="card">
        <p>Download the feedback report for <b>{role}</b>.</p>
        <button
          onClick={handleExport}
          disabled={loading}
          className={`btn ${loading ? "btn-disabled" : ""}`}
        >
          {loading ? "Preparing..." : "Download JSON Report"}
        </button>
      </div>

      <style>{`
        .btn-disabled {
          background: #9ca3af !important;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}
