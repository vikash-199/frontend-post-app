import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../api/axios';

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: '', content: '' });

  useEffect(() => {
    API.get(`/posts/${id}`).then((res) => setForm(res.data));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.put(`/posts/${id}`, form);
    navigate('/');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded">
      <input
        value={form.title}
        className="w-full border p-2 mb-4"
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <textarea
        value={form.content}
        className="w-full border p-2 mb-4"
        onChange={(e) => setForm({ ...form, content: e.target.value })}
      />
      <button className="bg-green-500 text-white px-4 py-2 rounded">
        Update
      </button>
    </form>
  );
}
