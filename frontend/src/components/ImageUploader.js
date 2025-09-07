import { useState } from 'react';
import axios from 'axios';


export default function ImageUploader({ onUpload }) {
const [file, setFile] = useState(null);
const [projectId, setProjectId] = useState('');


const handleUpload = () => {
const formData = new FormData();
formData.append('image', file);
formData.append('projectId', projectId);
axios.post(`${process.env.REACT_APP_API_URL}/api/images/upload`, formData)
.then(res => onUpload(res.data))
.catch(err => console.error(err));
};


return (
<div>
<input type="text" placeholder="Project ID" value={projectId} onChange={e => setProjectId(e.target.value)} />
<input type="file" onChange={e => setFile(e.target.files[0])} />
<button onClick={handleUpload}>Upload</button>
</div>
);
}