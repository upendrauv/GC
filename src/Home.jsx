import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function Home() {
  const [showReset, setShowReset] = useState(false);
  const [newPassword, setNewPassword] = useState("");

  const handlePasswordReset = async () => {
    const token = localStorage.getItem("token");

    const response = await fetch("http://localhost:8080/update-password", {
      method: "POST",
      headers: 
      {
        "Content-Type": "application/json",
        "token": token
      },
      body: JSON.stringify({ newPassword })
    });

    const text = await response.text();
    alert(text);
  };

  return (
    <div className="container mt-5">
      
      {/* Welcome Card */}
      <div className="card shadow p-4">
        <h1 className="text-center mb-4">Welcome to Home Page</h1>

        <div className="text-center">
          <button 
            className="btn btn-link text-primary"
            onClick={() => setShowReset(true)}
          >
            Forgot Password?
          </button>
        </div>
      </div>

      {/* Reset Password Box */}
      {showReset && (
        <div className="card shadow mt-4 p-4">
          <h4 className="mb-3">Reset Password</h4>

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Enter New Password"
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <button 
            className="btn btn-success w-100"
            onClick={handlePasswordReset}
          >
            Update Password
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;



// 🎨 What Bootstrap Improvements Were Added?
// ✔ 1. Bootstrap Container
// <div className="container mt-5">


// Centers everything and adds top spacing.

// ✔ 2. Card Layout
// <div className="card shadow p-4">


// Gives:

// White background

// Rounded edges

// Shadow effect

// Beautiful padding

// ✔ 3. Bootstrap Button Styles
// className="btn btn-link text-primary"
// className="btn btn-success w-100"


// Used:

// btn → default Bootstrap button

// btn-link → looks like a link

// btn-success → green button

// w-100 → full width

// ✔ 4. Form Styles
// className="form-control"


// This makes input boxes look clean:

// Borders

// Padding

// Focus effect

// ✔ 5. Spacing Classes

// mb-3 → margin bottom

// mt-4 → margin top

// p-4 → padding

// text-center → center align

// This teaches them real frontend layout skills.