/* import { useState, useEffect } from 'react';
import axios from 'axios';
import ImageUploader from '../components/ImageUploader';


export default function Home() {
const [projects, setProjects] = useState([]);


useEffect(() => {
axios.get(`${process.env.REACT_APP_API_URL}/api/projects`)
.then(res => setProjects(res.data))
.catch(err => console.error(err));
}, []);


const handleUpload = (image) => {
console.log('Image uploaded:', image);
};


return (
<div>
<h1>DesignSight - Home</h1>
<ImageUploader onUpload={handleUpload} />
<h2>Projects</h2>
<ul>
{projects.map(project => (
<li key={project._id}>{project.name}</li>
))}
</ul>
</div>
);
} */
import { useState} from "react";
import { useNavigate} from "react-router-dom";
import axios from "axios";

// ------------------ HOME COMPONENT ------------------
export default function Home() {
  const [file, setFile] = useState(null);
  const [projectId, setProjectId] = useState("");
  const navigate = useNavigate();

  const handleUpload = async () => {
    if (!file || !projectId) {
      alert("Please provide a Project ID and select a file.");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);
    formData.append("projectId", projectId);

    try {
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/images/upload`,
        formData
      );
      navigate(`/project/${response.data.imageId}`);
    } catch (error) {
      console.error(error);
      alert("Upload failed. Please try again.");
    }
  };

  return (
    <div className="page-container">
      <h1 className="title">Upload Design Image</h1>
      <div className="card">
        <input
          type="text"
          placeholder="Enter Project ID"
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          className="input-field"
        />
        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="input-file"
        />
        <button onClick={handleUpload} className="btn">
          Upload
        </button>
      </div>

      <style>{`
        .page-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          min-height: 100vh;
          background: #f9fafb;
          padding: 40px;
        }
        .title {
          font-size: 2rem;
          font-weight: bold;
          margin-bottom: 20px;
          color: #333;
        }
        .card {
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          gap: 15px;
          width: 100%;
          max-width: 400px;
        }
        .input-field {
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 6px;
          font-size: 14px;
        }
        .input-file {
          font-size: 14px;
        }
        .btn {
          background: #2563eb;
          color: white;
          padding: 10px;
          border: none;
          border-radius: 6px;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn:hover {
          background: #1e40af;
        }
      `}</style>
    </div>
  );
}


