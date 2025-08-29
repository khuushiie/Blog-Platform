import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log('Fetching post with ID:', id);
    axios.get(`/api/posts/${id}`)
      .then(res => {
        console.log('Post response:', res.data);
        setPost(res.data);
      })
      .catch(err => {
        console.error('Error fetching post:', err.message, err.response);
        setError('Failed to load post. Please try again.');
      });
  }, [id]);

  if (error) {
    return <div className="container py-12 text-center text-red-600">{error}</div>;
  }

  if (!post) {
    return <div className="container py-12 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="hero">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-['Playfair_Display']">{post.title}</h1>
          <p className="mt-4 text-gray-200 text-sm">By {post.author?.username || 'Unknown'} on {new Date(post.createdAt).toLocaleDateString()}</p>
        </div>
      </header>
      <main className="container py-12">
        <div className="card">
          <p className="text-gray-700 leading-relaxed">{post.content}</p>
          <Link to="/" className="btn btn-primary mt-6 inline-block">Back to Home</Link>
        </div>
      </main>
      <footer className="bg-gray-800 text-white py-6">
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} My Blog. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default PostDetail;