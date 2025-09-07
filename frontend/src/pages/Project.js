/* import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import FeedbackOverlay from '../components/FeedbackOverlay';
import RoleSwitcher from '../components/RoleSwitcher';


export default function Project() {
const { imageId } = useParams();
const [feedbackItems, setFeedbackItems] = useState([]);
const [role, setRole] = useState('designer');


useEffect(() => {
axios.get(`${process.env.REACT_APP_API_URL}/api/feedback/${imageId}/${role}`)
.then(res => setFeedbackItems(res.data))
.catch(err => console.error(err));
}, [imageId, role]);


return (
<div>
<h1>Project Feedback</h1>
<RoleSwitcher currentRole={role} setRole={setRole} />
<FeedbackOverlay feedbackItems={feedbackItems} />
</div>
);
} */
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

export default function Project() {
  const { imageId } = useParams();
  const [feedback, setFeedback] = useState([]);

  useEffect(() => {
    async function fetchFeedback() {
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/feedback/${imageId}`
        );
        setFeedback(response.data);
      } catch (error) {
        console.error("Error fetching feedback:", error);
      }
    }
    fetchFeedback();
  }, [imageId]);

  return (
    <div className="page-container">
      <h1 className="title">Design Feedback</h1>
      <div className="image-wrapper">
        <img
          src={`${process.env.REACT_APP_API_URL}/uploads/${imageId}`}
          alt="Design"
          className="design-image"
        />
        {feedback.map((item, index) => (
          <div
            key={index}
            className="feedback-box"
            style={{
              top: item.coordinates.y,
              left: item.coordinates.x,
              width: item.coordinates.width,
              height: item.coordinates.height,
            }}
          >
            <span className="tooltip">{item.message}</span>
          </div>
        ))}
      </div>

      <style>{`
        .image-wrapper {
          position: relative;
          max-width: 900px;
          width: 100%;
          border: 1px solid #ddd;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          overflow: hidden;
        }
        .design-image {
          width: 100%;
          display: block;
        }
        .feedback-box {
          position: absolute;
          border: 2px solid #e63946;
          background-color: rgba(230, 57, 70, 0.3);
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .feedback-box:hover {
          background-color: rgba(230, 57, 70, 0.5);
        }
        .tooltip {
          position: absolute;
          top: -28px;
          left: 0;
          background: #333;
          color: #fff;
          padding: 4px 8px;
          font-size: 12px;
          border-radius: 4px;
          opacity: 0;
          white-space: nowrap;
          transition: opacity 0.2s;
        }
        .feedback-box:hover .tooltip {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}