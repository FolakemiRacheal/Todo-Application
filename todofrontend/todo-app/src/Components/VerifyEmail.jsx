import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Css/Auth.css";

function VerifyEmail() {
  const { id, token } = useParams(); // 👈 get id and token from URL
  const [message, setMessage] = useState("Verifying your email...");
  const navigate = useNavigate();

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await axios.get(`http://localhost:2101/api/verify/${id}/${token}`);
        
        setMessage(res.data.message || "Email verified successfully ");

        // Redirect after 3 seconds
        setTimeout(() => {
          navigate("/");
        }, 3000);
      } catch (err) {
        setMessage(err.response?.data?.message || "Invalid or expired link ❌");
      }
    };

    verifyEmail();
  }, [id, token, navigate]);

  return (
    <div className="form-container">
      <h2>Email Verification</h2>
      <p>{message}</p>
    </div>
  );
}

export default VerifyEmail;
