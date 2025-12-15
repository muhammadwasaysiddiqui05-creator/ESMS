// import React, { useState } from 'react';
// import axios from "axios";
// import { useNavigate } from 'react-router-dom';
// import { FaEnvelope, FaLock } from 'react-icons/fa';

// const Login = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     email: '',
//     password: ''
//   });

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const validate = () => {
//     const newErrors = {};
//     if (!formData.email.trim()) newErrors.email = 'Email is required';
//     if (!formData.password.trim()) newErrors.password = 'Password is required';
//     return newErrors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const validationErrors = validate();

//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//       return;
//     }

//     try {
//       setLoading(true);

//       // 🔥 Backend Login Request
//       const res = await axios.post("http://localhost:3000/auth/login", formData);

//       // 🔐 Token Save in localStorage
//       localStorage.setItem("token", res.data.token);

//       // 🟢 Redirect to homepage
//       navigate("/");

//     } catch (error) {
//       console.log(error);
//       alert("Invalid Credentials");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
//       <div className="card p-4 shadow-lg" style={{ width: '100%', maxWidth: '450px', borderRadius: '20px' }}>
        
//         <h2 className="text-center mb-4" style={{ color: '#4A2E80' }}>Welcome Back</h2>

//         <form onSubmit={handleSubmit}>
          
//           {/* Email */}
//           <div className="mb-3">
//             <label className="form-label" style={{ color: '#4A2E80' }}>Email</label>
//             <div className="input-group">
//               <span className="input-group-text"><FaEnvelope color="#4A2E80" /></span>
//               <input
//                 type="email"
//                 className={`form-control ${errors.email ? 'is-invalid' : ''}`}
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="Enter your email"
//               />
//               {errors.email && <div className="invalid-feedback">{errors.email}</div>}
//             </div>
//           </div>

//           {/* Password */}
//           <div className="mb-4">
//             <label className="form-label" style={{ color: '#4A2E80' }}>Password</label>
//             <div className="input-group">
//               <span className="input-group-text"><FaLock color="#4A2E80" /></span>
//               <input
//                 type="password"
//                 className={`form-control ${errors.password ? 'is-invalid' : ''}`}
//                 name="password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 placeholder="Enter your password"
//               />
//               {errors.password && <div className="invalid-feedback">{errors.password}</div>}
//             </div>
//           </div>

//           {/* Login Button */}
//           <button type="submit" className="btn w-100 rounded-pill" style={{ background: '#4A2E80', color: '#fff' }}>
//             {loading ? "Please wait..." : "Login"}
//           </button>

//         </form>

//         <p className="text-center mt-3 small">
//           Don’t have an account? <a href="/signup" style={{ color: '#4A2E80' }}>Sign Up</a>
//         </p>

//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock } from 'react-icons/fa';


const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password.trim()) newErrors.password = 'Password is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);

      // 🔥 Backend Login Request
      const res = await axios.post("http://localhost:3000/auth/login", formData);

      // 🔐 Token & User Save in localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // 🟢 Redirect based on user role
      const role = res.data.user.role;
      if (role == "attendee") {
        navigate("/");
      }else if (role === "exhibitor") {
  window.location.href = `http://localhost:5175/login?token=${res.data.token}&user=${encodeURIComponent(JSON.stringify(res.data.user))}`;
}
else if (role == "organizer") {
        window.location.href = "http://localhost:5174/";
      }

    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Invalid Credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
      <div className="card p-4 shadow-lg" style={{ width: '100%', maxWidth: '450px', borderRadius: '20px' }}>
        
        <h2 className="text-center mb-4" style={{ color: '#4A2E80' }}>Welcome Back</h2>

        <form onSubmit={handleSubmit}>
          
          {/* Email */}
          <div className="mb-3">
            <label className="form-label" style={{ color: '#4A2E80' }}>Email</label>
            <div className="input-group">
              <span className="input-group-text"><FaEnvelope color="#4A2E80" /></span>
              <input
                type="email"
                className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
              {errors.email && <div className="invalid-feedback">{errors.email}</div>}
            </div>
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="form-label" style={{ color: '#4A2E80' }}>Password</label>
            <div className="input-group">
              <span className="input-group-text"><FaLock color="#4A2E80" /></span>
              <input
                type="password"
                className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>
          </div>

          {/* Login Button */}
          <button type="submit" className="btn w-100 rounded-pill" style={{ background: '#4A2E80', color: '#fff' }}>
            {loading ? "Please wait..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-3 small">
          Don’t have an account? <a href="/signup" style={{ color: '#4A2E80' }}>Sign Up</a>
        </p>

      </div>
    </div>
  );
};

export default Login;
