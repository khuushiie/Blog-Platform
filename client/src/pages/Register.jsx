import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      console.log('Registering with:', { username, isAdmin });
      const res = await axios.post('/api/auth/register', { username, password, isAdmin });
      localStorage.setItem('token', res.data.token);
      setError(null);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register');
      console.error('Error registering:', err.message, err.response);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="card max-w-md w-full fade-in">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6 font-['Playfair_Display']">Register</h1>
        {error && <div className="text-red-600 text-center mb-4">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Username</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="input-field"
            />
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={isAdmin}
              onChange={e => setIsAdmin(e.target.checked)}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label className="ml-2 block text-sm font-medium text-gray-700">Register as Admin</label>
          </div>
          <button type="submit" className="btn btn-primary w-full">Register</button>
        </form>
        <p className="mt-4 text-center text-sm text-gray-600">
          Already registered? <Link to="/login" className="text-blue-500 hover:underline">Log in here</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;