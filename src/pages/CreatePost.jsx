import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

export default function CreatePost() {
  const [form, setForm] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 🔴 Validation (IMPORTANT)
    if (!form.title || !form.content) {
      setError('Title and Content are required');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const res = await API.post('/posts', form);

      console.log('Created:', res.data); // ✅ Debug

      navigate('/');
    } catch (err) {
      console.error('CREATE ERROR:', err);

      // 🔥 Better error handling
      if (err.response) {
        setError(err.response.data.message || 'Failed to create post');
      } else {
        setError('Server not reachable');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md"
      >
        <h2 className="text-2xl font-semibold mb-4">Create Post</h2>

        {/* 🔴 Error Message */}
        {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}

        <input
          className="w-full border p-2 mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          className="w-full border p-2 mb-4 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Content"
          rows="5"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Post'}
        </button>
      </form>
    </div>
  );
}
