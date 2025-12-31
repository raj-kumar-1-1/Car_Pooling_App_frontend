import { useState } from "react";
import API from "../api";
import "../styles/register.css";

export default function Register() {
  const [role, setRole] = useState("RIDER");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    mobile: "",
    vehicle_name: "",
    vehicle_number: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async () => {
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        gender: form.gender,
        mobile: form.mobile,
        role
      };

      if (role === "DRIVER") {
        payload.vehicle_name = form.vehicle_name;
        payload.vehicle_number = form.vehicle_number;
      }

      await API.post("/auth/register", payload);
      alert("Registration successful. Please login.");
    } catch (err) {
      alert("Registration failed");
      console.error(err);
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h2 className="register-title">Create Account</h2>

        <select
          className="register-input"
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="RIDER">Rider</option>
          <option value="DRIVER">Driver</option>
        </select>

        <input
          className="register-input"
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          className="register-input"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          className="register-input"
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <select
          className="register-input"
          name="gender"
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input
          className="register-input"
          name="mobile"
          placeholder="Mobile Number"
          onChange={handleChange}
        />

        {role === "DRIVER" && (
          <>
            <input
              className="register-input"
              name="vehicle_name"
              placeholder="Vehicle Name"
              onChange={handleChange}
            />
            <input
              className="register-input"
              name="vehicle_number"
              placeholder="Vehicle Number"
              onChange={handleChange}
            />
          </>
        )}

        <button className="register-btn" onClick={register}>
          Register
        </button>
      </div>
    </div>
  );
}
