import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginUser = async () => {
    const response = await fetch("http://localhost:8080/login", 
      {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    console.log(response)
    
    const token = await response.text();
    console.log(token)
    if (token === "Invalid credentials" || token === "User not found") {
      alert(token);
      return;
    }

    localStorage.setItem("token", token);
    alert("Login Successful!");

    navigate("/home");
  };

  return (
    <div>
      <h2>Login</h2>

      <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} /><br />
      <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} /><br />

      <button onClick={loginUser}>Login</button>
    </div>
  );
}

export default Login;
