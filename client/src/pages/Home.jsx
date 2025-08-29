import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import PostList from '../components/PostList';

function Home() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('API URL:', import.meta.env.VITE_API_URL);
    axios.get('/api/posts')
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
        setError('Failed to load posts. Please try again later.');
        setPosts([]);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="hero">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-['Playfair_Display']">Welcome to My Blog</h1>
          <p className="mt-4 text-lg md:text-xl opacity-90">Discover stories, ideas, and insights from our community.</p>
          <Link to="/login" className="btn btn-primary mt-6 inline-block">Login as Admin</Link>
        </div>
      </header>
      <main className="container py-12">
        {error && <div className="text-red-600 text-center mb-4">{error}</div>}
        <h2 className="text-3xl font-semibold text-gray-800 mb-8 fade-in">Latest Posts</h2>
        <PostList posts={posts} />
      </main>
      <footer className="bg-gray-800 text-white py-6">
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} My Blog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;