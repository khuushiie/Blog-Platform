import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import PostForm from '../components/PostForm';
import PostList from '../components/PostList';

function Admin() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    console.log('Admin fetching posts with token:', token);
    if (!token) {
      setError('Please log in to access the admin panel.');
      navigate('/login');
      return;
    }

    axios.get('/api/posts', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => {
        console.log('Posts response:', res.data);
        if (Array.isArray(res.data)) {
          setPosts(res.data);
        } else {
          console.error('API response is not an array:', res.data);
          setPosts([]);
        }
      })
      .catch(err => {
        console.error('Error fetching posts:', err.message, err.response);
        if (err.response?.status === 401) {
          setError('Session expired or invalid token. Please log in again.');
          localStorage.removeItem('token');
          navigate('/login');
        } else {
          setError('Failed to load posts. Please try again.');
          setPosts([]);
        }
      });
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="hero">
        <div className="container flex justify-between items-center">
          <h1 className="text-3xl md:text-4xl font-bold font-['Playfair_Display']">Admin Panel</h1>
          <button
            onClick={() => { localStorage.removeItem('token'); navigate('/login'); }}
            className="btn btn-danger"
          >
            Logout
          </button>
        </div>
      </header>
      <main className="container py-12">
        {error && <div className="text-red-600 text-center mb-4">{error}</div>}
        <div className="card mb-12 fade-in">
          <h3 className="text-2xl font-semibold text-blue-600 mb-6">Create New Post</h3>
          <PostForm setPosts={setPosts} />
        </div>
        <h2 className="text-3xl font-semibold text-gray-800 mb-8 fade-in">Manage Posts</h2>
        <PostList posts={posts} admin={true} setPosts={setPosts} />
      </main>
      <footer className="bg-gray-800 text-white py-6">
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} My Blog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Admin;