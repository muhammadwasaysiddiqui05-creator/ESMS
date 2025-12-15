import  { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';


const Login = () => {
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const navigate = useNavigate();


const handleLogin = async (e) => {
e.preventDefault();
try {
const res = await API.post('/auth/login', { email, password });
localStorage.setItem('token', res.data.token);
navigate('/');
} catch (err) {
alert(err.response?.data?.message || 'Login failed');
}
};


return (
<div className="h-screen flex items-center justify-center bg-purple-50">
<form onSubmit={handleLogin} className="bg-white p-8 rounded shadow-md w-96">
<h2 className="text-purple-700 font-bold text-2xl mb-4">Admin Login</h2>
<input type="email" placeholder="Email" className="w-full p-2 mb-4 border rounded" value={email} onChange={e => setEmail(e.target.value)} required />
<input type="password" placeholder="Password" className="w-full p-2 mb-4 border rounded" value={password} onChange={e => setPassword(e.target.value)} required />
<button type="submit" className="bg-purple-700 text-white w-full py-2 rounded">Login</button>
</form>
</div>
);
};


export default Login;