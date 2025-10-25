import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "./Login.css";

const Login = ({ onSwitch, onAuthenticate }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      onAuthenticate();
    } catch (error) {
      setErr("Invalid email or password!");
    }
  };

  return (
    <div className="auth-bg-center">
      <div className="auth-container">
        <h2>Login</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Email</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter email" />
          <label>Password</label>
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" />
          <button className="btn-primary" type="submit">Login</button>
          {err && <div style={{ color: "red", marginTop: 8 }}>{err}</div>}
        </form>
        <p>
          Don't have an account? <button className="btn-link" onClick={onSwitch}>Sign Up</button>
        </p>
      </div>
    </div>
  );
};
export default Login;
