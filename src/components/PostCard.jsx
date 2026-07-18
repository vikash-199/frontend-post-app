import { Link } from 'react-router-dom';

export default function PostCard({ post, onDelete }) {
  return (
    <div className="bg-white p-4 shadow rounded mb-4">
      <h2 className="text-xl font-bold">{post.title}</h2>
      <p className="text-gray-600">{post.content.slice(0, 100)}...</p>

      <div className="flex gap-3 mt-3">
        <Link to={`/post/${post._id}`} className="text-blue-500">
          View
        </Link>
        <Link to={`/edit/${post._id}`} className="text-yellow-500">
          Edit
        </Link>
        <button onClick={() => onDelete(post._id)} className="text-red-500">
          Delete
        </button>
      </div>
    </div>
  );
}
