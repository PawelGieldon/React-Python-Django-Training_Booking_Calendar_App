import React, { useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post("register/", { username, password }, { headers: { "Content-Type": "application/json" } });
      alert("Rejestracja udana!");
      navigate("/login");
    } catch (err) {
      if (err.response) alert(`Błąd rejestracji: ${JSON.stringify(err.response.data)}`);
      else alert("Błąd rejestracji");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit">Register</button>
    </form>
  );
};

export default Register;