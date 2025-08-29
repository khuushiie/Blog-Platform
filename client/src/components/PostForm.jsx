import { useState } from 'react';
import axios from 'axios';

function PostForm({ setPosts, post }) {
  const [title, setTitle] = useState(post ? post.title : '');
  const [content, setContent] = useState(post ? post.content : '');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    console.log('Saving post with token:', token);
    try {
      if (post) {
        const res = await axios.put(`/api/posts/${post._id}`, { title, content }, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPosts(prev => prev.map(p => (p._id === post._id ? res.data : p)));
      } else {
        const res = await axios.post('/api/posts', { title, content }, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPosts(prev => [res.data, ...prev]);
      }
      setTitle('');
      setContent('');
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save post');
      console.error('Error saving post:', err.message, err.response);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 fade-in">
      {error && <div className="text-red-600">{error}</div>}
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="input-field"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Content</label>
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          className="input-field h-40"
        ></textarea>
      </div>
      <button type="submit" className="btn btn-primary">
        {post ? 'Update' : 'Create'} Post
      </button>
    </form>
  );
}

export default PostForm;