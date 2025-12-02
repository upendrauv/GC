import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const registerUser = async () => {
    const response = await fetch("http://localhost:8080/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, email, role })
    });

    const text = await response.text();
    alert(text);
  };

  return (
    <div className="container mt-5">

      {/* Bootstrap Card */}
      <div className="card p-4 shadow-lg" style={{ maxWidth: "500px", margin: "auto" }}>
        <h2 className="text-center mb-4">Register</h2>

        {/* Username */}
        <div className="mb-3">
          <label className="form-label">Username</label>
          <input 
            className="form-control"
            placeholder="Enter username"
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input 
            type="password"
            className="form-control"
            placeholder="Enter password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Email */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input 
            className="form-control"
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Role Dropdown */}
        <div className="mb-3">
          <label className="form-label">Role</label>
          <select 
            className="form-select"
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="">Choose Role...</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
            <option value="hr">HR</option>
          </select>
        </div>

        {/* Button */}
        <button 
          className="btn btn-primary w-100"
          onClick={registerUser}
        >
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;
