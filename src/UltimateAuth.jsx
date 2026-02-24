import "./UltimateAuth.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UltimateAuth() {

  const navigate = useNavigate();

  const [users, setUsers] = useState([
    { email: "admin@gmail.com", password: "1234", role: "admin" }
  ]);

  // 🔹 Login State
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // 🔹 Register State
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");

  // ---------------- LOGIN ----------------
  const handleLogin = (e) => {
    e.preventDefault();

    const user = users.find(
      (u) => u.email === loginEmail && u.password === loginPassword
    );

    if (!user) {
      alert("Invalid Credentials ❌");
      return;
    }

    if (user.role === "admin") {
      navigate("/admin");
    } else {
      navigate("/user");
    }
  };

  // ---------------- REGISTER ----------------
  const handleRegister = (e) => {
    e.preventDefault();

    setUsers([
      ...users,
      { email: registerEmail, password: registerPassword, role: "user" }
    ]);

    alert("Registered Successfully 🎉");

    // 🔥 FORM CLEAR KARNE KA CODE
    setRegisterEmail("");
    setRegisterPassword("");
  };

  return (
    <div className="container dark">
      <div className="card">

        {/* LOGIN */}
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            required
            placeholder="Email"
            value={loginEmail}
            onChange={(e)=>setLoginEmail(e.target.value)}
          />

          <input
            type="password"
            required
            placeholder="Password"
            value={loginPassword}
            onChange={(e)=>setLoginPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        <hr style={{margin:"20px 0"}}/>

        {/* REGISTER */}
        <h3>Register</h3>
        <form onSubmit={handleRegister}>
          <input
            type="email"
            required
            placeholder="Email"
            value={registerEmail}
            onChange={(e)=>setRegisterEmail(e.target.value)}
          />

          <input
            type="password"
            required
            placeholder="Password"
            value={registerPassword}
            onChange={(e)=>setRegisterPassword(e.target.value)}
          />

          <button type="submit">Register</button>
        </form>

      </div>
    </div>
  );
}