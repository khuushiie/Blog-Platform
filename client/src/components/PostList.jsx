import { Link } from 'react-router-dom';
import axios from 'axios';
import PostForm from './PostForm';

function PostList({ posts, admin, setPosts }) {
  const handleDelete = async (id) => {
    const token = localStorage.getItem('token');
    console.log('Deleting post with token:', token);
    try {
      await axios.delete(`/api/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      console.error('Error deleting post:', err.message, err.response);
    }
  };

  if (!Array.isArray(posts) || posts.length === 0) {
    return (
      <div className="text-center text-gray-600">
        No posts available. {admin ? 'Create a new post above.' : 'Check back later!'}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {posts.map(post => (
        <div key={post._id} className="card flex flex-col">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-blue-600 mb-2">{post.title}</h2>
            <p className="text-gray-500 text-sm mb-2">By {post.author?.username || 'Unknown'} on {new Date(post.createdAt).toLocaleDateString()}</p>
            <p className="text-gray-700 line-clamp-3">{post.content}</p>
            <div className="mt-4 flex space-x-4">
              <Link to={`/post/${post._id}`} className="text-blue-500 hover:underline font-medium">Read more</Link>
              {admin && (
                <>
                  <button
                    onClick={() => setPosts(prev => prev.map(p => (p._id === post._id ? { ...p, edit: true } : p)))}
                    className="text-yellow-600 hover:underline font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(post._id)}
                    className="text-red-600 hover:underline font-medium"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
            {admin && post.edit && <PostForm post={post} setPosts={setPosts} />}
          </div>
        </div>
      ))}
    </div>
  );
}

export default PostList;