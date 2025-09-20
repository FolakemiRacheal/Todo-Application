
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Todo from './Components/Todo';
import ForgotPassword from "./Components/ForgotPassword";
import VerifyEmail from "./Components/VerifyEmail";
import ResetPassword from "./Components/ResetPassword";


function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
           <Route path="/todo" element={<Todo />} /> 
            <Route path="/verify/:id/:token" element={<VerifyEmail />} /> 
            <Route path="/reset-password/:id/:token" element={<ResetPassword />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
