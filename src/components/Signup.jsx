import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "./Signup.css";

const Signup = ({ onSwitch, onAuthenticate }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setErr("Passwords do not match!");
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      onAuthenticate();
    } catch (error) {
      setErr(error.message);
    }
  };

  return (
    <div className="auth-bg-center">
      <div className="auth-container">
        <h2>Sign Up</h2>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>Email</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter email" />
          <label>Password</label>
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Create password" />
          <label>Confirm Password</label>
          <input type="password" required value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Confirm password" />
          <button className="btn-primary" type="submit">Sign Up</button>
          {err && <div style={{ color: "red", marginTop: 8 }}>{err}</div>}
        </form>
        <p>
          Already have an account? <button className="btn-link" onClick={onSwitch}>Login</button>
        </p>
      </div>
    </div>
  );
};
export default Signup;

