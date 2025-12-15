






import axios from "axios";
import React, { useState } from "react";
import { FaUser, FaEnvelope, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaGoogle } from "react-icons/fa";
import signupImg from "../assets/signup.avif";


const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const [errors, setErrors] = useState({});

  const theme = {
    purple: "#4A2E80",
    deepBlue: "#1D1A3A",
    yellow: "#F8B324",
    gray: "#F5F5F5",
    white: "#FFFFFF",
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Username is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Minimum 6 characters";

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      try {
        const register = await axios.post(
          "http://localhost:3000/auth/signup",
          formData
        );

        if (register.status === 200 || register.status === 201) {
          alert(register.data.message);
          navigate("/login");
        } else {
          alert("Registration failed");
        }
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: theme.gray,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      <div
        className="shadow-lg rounded-4 d-flex flex-wrap"
        style={{
          width: "100%",
          maxWidth: "980px",
          background: theme.white,
        }}
      >
        {/* LEFT ILLUSTRATION AREA */}
        <div
          className="col-md-6 d-flex align-items-center justify-content-center p-4"
          style={{
            background: theme.white,
          }}
        >
          <img
            src={signupImg}
            alt="Signup Visual"
            style={{
              width: "90%",
              maxWidth: "380px",
            }}
          />
        </div>

        {/* RIGHT FORM AREA */}
        <div
          className="col-md-6 p-5"
          style={{ background: theme.white, minHeight: "450px" }}
        >
          <h2
            className="fw-bold mb-4"
            style={{ color: theme.deepBlue, fontSize: "32px" }}
          >
            Sign up
          </h2>

          <form onSubmit={handleSubmit}>
            {/* Username */}
            <div className="mb-3">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <FaUser />
                </span>
                <input
                  type="text"
                  name="name"
                  className={`form-control ${errors.name && "is-invalid"}`}
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                />
                {errors.name && (
                  <div className="invalid-feedback">{errors.name}</div>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="mb-3">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <FaEnvelope />
                </span>
                <input
                  type="email"
                  name="email"
                  className={`form-control ${errors.email && "is-invalid"}`}
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <div className="invalid-feedback">{errors.email}</div>
                )}
              </div>
            </div>

            {/* Password */}
            <div className="mb-3">
              <div className="input-group">
                <span className="input-group-text bg-white">
                  <FaLock />
                </span>
                <input
                  type="password"
                  name="password"
                  className={`form-control ${errors.password && "is-invalid"}`}
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                />
                {errors.password && (
                  <div className="invalid-feedback">{errors.password}</div>
                )}
              </div>
            </div>

            {/* Remember me */}
            <div className="form-check mb-3">
              <input className="form-check-input" type="checkbox" />
              <label className="form-check-label"> Remember me </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="btn w-100 py-2 rounded-2"
              style={{
                background: theme.purple,
                color: theme.white,
                fontSize: "16px",
              }}
            >
              Sign Up
            </button>
          </form>

          {/* Already account link */}
          <p className="text-center mt-3">
            Already have an account?{" "}
            <a href="/login" style={{ color: theme.purple }}>
              Login
            </a>
          </p>

          {/* Social login */}
          <p className="text-center mt-3">Or login with</p>

          <div className="d-flex justify-content-center gap-3 mt-2">
            <button
              className="btn rounded-circle"
              style={{ background: theme.deepBlue, width: 40, height: 40 }}
            >
              <FaFacebookF color="white" />
            </button>

            <button
              className="btn rounded-circle"
              style={{ background: theme.purple, width: 40, height: 40 }}
            >
              <FaTwitter color="white" />
            </button>

            <button
              className="btn rounded-circle"
              style={{ background: "#dd4b39", width: 40, height: 40 }}
            >
              <FaGoogle color="white" />
            </button>
          </div>

          {/* Bottom Create Account */}
          <p className="text-center mt-3">
            <a
              href="/signup"
              style={{
                color: theme.deepBlue,
                textDecoration: "underline",
              }}
            >
              Create an account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
