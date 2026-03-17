import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const CreatePost = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim() && !file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('content', content);
    if (file) {
      formData.append('media', file);
    }
    // defaulted to public for now
    formData.append('isPublic', true);

    try {
      const { data } = await axios.post('http://localhost:5000/api/posts', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setContent('');
      setFile(null);
      if (onPostCreated) onPostCreated(data);
    } catch (error) {
      console.error('Failed to create post', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card mb-6">
      <div className="flex gap-4">
        <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center font-bold text-brand shrink-0 ring-2 ring-white/50">
          {user?.name?.charAt(0)}
        </div>
        <form onSubmit={handleSubmit} className="flex-1">
          <textarea
            className="w-full bg-transparent border-none focus:ring-0 text-slate-800 resize-none outline-none placeholder-slate-400 mb-2 font-medium"
            placeholder={`What's on your mind, ${user?.name}?`}
            rows="3"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          {file && (
            <div className="mb-3 text-xs font-bold text-brand bg-purple-50 px-3 py-1.5 rounded-full inline-block border border-purple-100">
              📎 {file.name}
            </div>
          )}
          <div className="flex justify-between items-center border-t border-purple-100/50 pt-4">
            <label className="cursor-pointer text-slate-500 hover:text-brand transition-all text-sm flex items-center gap-2 font-semibold bg-white/50 px-3 py-1.5 rounded-xl border border-white/20 hover:border-brand/20">
              <input 
                type="file" 
                className="hidden" 
                accept="image/*,video/*"
                onChange={(e) => setFile(e.target.files[0])}
              />
              🖼️ Add Media
            </label>
            <button 
              type="submit" 
              disabled={loading || (!content.trim() && !file)}
              className="btn-primary text-sm px-8 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
