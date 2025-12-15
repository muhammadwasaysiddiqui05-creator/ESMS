import { useState } from 'react';
import API from '../services/api';
import { useNavigate, Link } from 'react-router-dom';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('attendee');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Step 1: Create account
      await API.post('/auth/signup', {
        name,
        email,
        password,
        role,
      });

      // Step 2: Auto Login after signup
      const loginRes = await API.post('/auth/login', {
        email,
        password
      });

      localStorage.setItem('token', loginRes.data.token);

      alert("Account created & logged in successfully!");
      navigate('/');

    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-purple-50">
      <form 
        onSubmit={handleSignup} 
        className="bg-white p-8 rounded shadow-md w-96"
      >
        <h2 className="text-purple-700 font-bold text-2xl mb-4">
          Create an Account
        </h2>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-2 mb-4 border rounded"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-4 border rounded"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <select
          className="w-full p-2 mb-4 border rounded"
          value={role}
          onChange={e => setRole(e.target.value)}
        >
          <option value="attendee">Attendee</option>
          <option value="organizer">Organizer</option>
          <option value="exhibitor">Exhibitor</option>
        </select>

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-4 border rounded"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-purple-700 text-white w-full py-2 rounded disabled:opacity-50"
        >
          {loading ? "Creating..." : "Sign Up"}
        </button>

        <p className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-700 font-medium">
            Login
          </Link>
        </p>

      </form>
    </div>
  );
};

export default Signup;
