


import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Css/Auth.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(""); // Success or error message
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:2101/api/forgotPassword", { email });
      setMessage(response.data.message || "Reset link sent successfully!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to send reset link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Reset Link"}
        </button>
      </form>

      {message && <p className="message">{message}</p>}

      <p>
        Back to{" "}
        <Link to="/" className="link">
          Login
        </Link>
      </p>
    </div>
  );
}

export default ForgotPassword;

