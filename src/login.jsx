import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Student");
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const getUsers = () => {
    const stored = localStorage.getItem("certifyUsers");
    return stored ? JSON.parse(stored) : [];
  };

  const saveUser = (newUser) => {
    const users = getUsers();
    users.push(newUser);
    localStorage.setItem("certifyUsers", JSON.stringify(users));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("⚠ Please fill in all fields");
      return;
    }

    const users = getUsers();
    const existingUser = users.find((u) => u.email === email);

    if (isRegistering) {
      if (existingUser) {
        setError("Email already registered");
        return;
      }
      const newUser = { email, password, role };
      saveUser(newUser);
      localStorage.setItem("certifyUser", JSON.stringify(newUser));
      setUser(newUser);
      navigate(role === "Issuer" ? "/admin" : "/student");
    } else {
      if (!existingUser || existingUser.password !== password) {
        setError("Invalid credentials");
        return;
      }
      localStorage.setItem("certifyUser", JSON.stringify(existingUser));
      setUser(existingUser);
      navigate(existingUser.role === "Issuer" ? "/admin" : "/student");
    }
  };

  return (
    <div className="page login">
      <h1>{isRegistering ? "Register" : "Login"}</h1>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="Student">Student</option>
          <option value="Issuer">Issuer</option>
        </select>
        <button type="submit">{isRegistering ? "Register" : "Login"}</button>
      </form>
      <p style={{ marginTop: "1rem" }}>
        {isRegistering ? "Already have an account?" : "Need an account?"}{" "}
        <span style={{ color: "#1a73e8", cursor: "pointer" }} onClick={() => { setIsRegistering(!isRegistering); setError(""); }}>
          {isRegistering ? "Login here" : "Register here"}
        </span>
      </p>
      {error && <p className="msg error">{error}</p>}
    </div>
  );
}

export default Login;
