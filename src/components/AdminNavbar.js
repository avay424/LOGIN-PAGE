import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminNavbar = () => {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const goToRole = (selectedRole) => {
    navigate(`/${selectedRole}`);
  };

  const goFromInput = () => {
    if (role === "student" || role === "teacher" || role === "admin") {
      navigate(`/${role}`);
    } else {
      alert("Enter valid role");
    }
  };

  return (
    <div style={{ padding: "20px", background: "#eee" }}>
      <h2>Navbar</h2>

      {/* 🔤 Input */}
      <input
        type="text"
        placeholder="Enter role (student/teacher/admin)"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />

      <button onClick={goFromInput}>Go</button>

      <hr />

      {/* 🔘 Buttons */}
      <button onClick={() => goToRole("student")}>Studentttt</button>
      <button onClick={() => goToRole("teacher")}>Teacherrrr</button>
      <button onClick={() => goToRole("admin")}>Admin</button>
    </div>
  );
};

export default AdminNavbar;