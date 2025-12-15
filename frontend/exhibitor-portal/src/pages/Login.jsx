// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:3000/api/auth/login", { email, password });
//       localStorage.setItem("token", res.data.token);
//       navigate("/");
//     } catch (err) {
//       alert(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(135deg, #1B2A41, #0A1628)",
//         padding: "20px",
//       }}
//     >
//       <div
//         style={{
//           width: "100%",
//           maxWidth: "400px",
//           padding: "40px",
//           borderRadius: "20px",
//           background: "rgba(255, 255, 255, 0.1)",
//           boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
//           backdropFilter: "blur(10px)",
//           border: "1px solid rgba(255,255,255,0.2)",
//           color: "#fff",
//         }}
//       >
//         <h2 style={{ textAlign: "center", marginBottom: "25px", fontSize: "28px", fontWeight: "600" }}>
//           Welcome Back 👋
//         </h2>

//         <form onSubmit={handleLogin}>
//           <label style={{ fontSize: "14px", marginBottom: "5px", display: "block" }}>Email</label>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             style={{
//               width: "100%",
//               padding: "12px",
//               borderRadius: "10px",
//               border: "none",
//               marginBottom: "15px",
//               outline: "none",
//               background: "rgba(255,255,255,0.2)",
//               color: "#fff",
//             }}
//           />

//           <label style={{ fontSize: "14px", marginBottom: "5px", display: "block" }}>Password</label>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={{
//               width: "100%",
//               padding: "12px",
//               borderRadius: "10px",
//               border: "none",
//               marginBottom: "20px",
//               outline: "none",
//               background: "rgba(255,255,255,0.2)",
//               color: "#fff",
//             }}
//           />

//           <button
//             type="submit"
//             style={{
//               width: "100%",
//               padding: "12px",
//               borderRadius: "10px",
//               border: "none",
//               background: "#F8B500",
//               color: "#000",
//               fontWeight: "600",
//               cursor: "pointer",
//               transition: "0.3s",
//             }}
//             onMouseOver={(e) => (e.target.style.opacity = "0.8")}
//             onMouseOut={(e) => (e.target.style.opacity = "1")}
//           >
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }










// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:3000/api/auth/login", { email, password });

//       // Store token, user info, role, and userId
//       localStorage.setItem("token", res.data.token);
//       localStorage.setItem("role", res.data.role || "user");
//       localStorage.setItem("userId", res.data.userId || "");
//       localStorage.setItem("name", res.data.name || "");
//       localStorage.setItem("email", res.data.email || "");

//       // Navigate to dashboard
//       navigate("/");
//     } catch (err) {
//       alert(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div
//       style={{
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         background: "linear-gradient(135deg, #1B2A41, #0A1628)",
//         padding: "20px",
//       }}
//     >
//       <div
//         style={{
//           width: "100%",
//           maxWidth: "400px",
//           padding: "40px",
//           borderRadius: "20px",
//           background: "rgba(255, 255, 255, 0.1)",
//           boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
//           backdropFilter: "blur(10px)",
//           border: "1px solid rgba(255,255,255,0.2)",
//           color: "#fff",
//         }}
//       >
//         <h2 style={{ textAlign: "center", marginBottom: "25px", fontSize: "28px", fontWeight: "600" }}>
//           Welcome Back 👋
//         </h2>

//         <form onSubmit={handleLogin}>
//           <label style={{ fontSize: "14px", marginBottom: "5px", display: "block" }}>Email</label>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//             style={{
//               width: "100%",
//               padding: "12px",
//               borderRadius: "10px",
//               border: "none",
//               marginBottom: "15px",
//               outline: "none",
//               background: "rgba(255,255,255,0.2)",
//               color: "#fff",
//             }}
//           />

//           <label style={{ fontSize: "14px", marginBottom: "5px", display: "block" }}>Password</label>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//             style={{
//               width: "100%",
//               padding: "12px",
//               borderRadius: "10px",
//               border: "none",
//               marginBottom: "20px",
//               outline: "none",
//               background: "rgba(255,255,255,0.2)",
//               color: "#fff",
//             }}
//           />

//           <button
//             type="submit"
//             style={{
//               width: "100%",
//               padding: "12px",
//               borderRadius: "10px",
//               border: "none",
//               background: "#F8B500",
//               color: "#000",
//               fontWeight: "600",
//               cursor: "pointer",
//               transition: "0.3s",
//             }}
//             onMouseOver={(e) => (e.target.style.opacity = "0.8")}
//             onMouseOut={(e) => (e.target.style.opacity = "1")}
//           >
//             Login
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }











import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const user = params.get("user");

    if (token && user) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", user);
      navigate("/", { replace: true });
    }
  }, []);

  return <p>Logging in...</p>;
}
